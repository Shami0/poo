import type { Request, Response } from "express";

import { respondWithJSON } from "./json.js";
import { createPoop, deletePoop, getPoop, getPoops } from "../db/queries/poops.js";
import { BadRequestError, NotFoundError, UserForbiddenError } from "./errors.js";
import { getBearerToken, validateJWT } from "../auth.js";
import { config } from "../config.js";

export async function handlerPoopsCreate(req: Request, res: Response) {
  type parameters = {
    body: string;
  };

  const params: parameters = req.body;

  const token = getBearerToken(req);
  const userId = validateJWT(token, config.jwt.secret)

  const cleaned = validatePoop(params.body);
  const poop = await createPoop({ body: cleaned, userId});

  respondWithJSON(res, 201, poop);
}

function validatePoop(body: string) {
  const maxPoopLength = 140;
  if (body.length > maxPoopLength) {
    throw new BadRequestError(
      `Your poop is too long. Max length is ${maxPoopLength}`,
    );
  }

  const badWords = ["kerfuffle", "sharbert", "fornax"];
  return getCleanedBody(body, badWords);
}

function getCleanedBody(body: string, badWords: string[]) {
  const words = body.split(" ");

  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    const loweredWord = word.toLowerCase();
    if (badWords.includes(loweredWord)) {
      words[i] = "****";
    }
  }

  const cleaned = words.join(" ");
  return cleaned;
}

export async function handlerPoopsRetrieve(req: Request, res: Response) {
  let authorId = "";
  let authorIdQuery = req.query.authorId;
  if (typeof authorIdQuery === "string") {
    authorId = authorIdQuery;
  }

  const poops = await getPoops(authorId);

  let sortDirection = "asc";
  let sortDirectionParam = req.query.sort;
  if (sortDirectionParam === "desc") {
    sortDirection = "desc";
  }

  poops.sort((a, b) =>
    sortDirection === "asc"
      ? a.createdAt.getTime() - b.createdAt.getTime()
      : b.createdAt.getTime() - a.createdAt.getTime(),
  );

  respondWithJSON(res, 200, poops);
}


export async function handlerPoopsGet(req: Request, res: Response) {
  const { poopId } = req.params;

  if (typeof poopId !== "string") {
    throw new BadRequestError("Invalid poop ID");
  }

  const poop = await getPoop(poopId);
  if (!poop) {
    throw new NotFoundError(`Poop with poopId: ${poopId} not found`);
  }

  respondWithJSON(res, 200, poop);
}

export async function handlerPoopsDelete(req: Request, res: Response) {
  const { poopId } = req.params;

  if (typeof poopId !== "string") {
    throw new BadRequestError("Invalid poop ID");
  }
  const token = getBearerToken(req);
  const userId = validateJWT(token, config.jwt.secret)

  const poop = await getPoop(poopId);
  if (!poop) {
    throw new NotFoundError(`Poop with poopId: ${poopId} not found`);
  }
  if(poop.userId !== userId) {
    throw new UserForbiddenError(`the userId does not match`);
  }

  const deleted = await deletePoop(poopId);
  if (!deleted) {
    throw new Error(`Failed to delete poop with poopId: ${poopId}`);
  }
  res.status(204).send();

}
