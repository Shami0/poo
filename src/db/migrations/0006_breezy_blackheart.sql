ALTER TABLE "chirps" RENAME TO "poops";
--> statement-breakpoint
ALTER TABLE "poops" RENAME CONSTRAINT "chirps_user_id_users_id_fk" TO "poops_user_id_users_id_fk";