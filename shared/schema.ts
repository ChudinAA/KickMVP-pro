import { sql } from "drizzle-orm";
import { pgTable, text, varchar, json, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const projects = pgTable("projects", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description").notNull(),
  category: text("category").notNull(),
  imageUrl: text("image_url").notNull(),
  videoUrl: text("video_url"),
  gifUrl: text("gif_url"),
  technologies: json("technologies").$type<string[]>().notNull(),
  timeSpent: integer("time_spent").notNull(), // hours
  features: json("features").$type<string[]>().notNull(),
  demoUrl: text("demo_url"),
  githubUrl: text("github_url")
});

export const contacts = pgTable("contacts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull(),
  message: text("message").notNull(),
  phone: text("phone"),
  projectType: text("project_type")
});

export const insertProjectSchema = createInsertSchema(projects).omit({
  id: true
});

export const insertContactSchema = createInsertSchema(contacts).omit({
  id: true
});

export type InsertProject = z.infer<typeof insertProjectSchema>;
export type Project = typeof projects.$inferSelect;
export type InsertContact = z.infer<typeof insertContactSchema>;
export type Contact = typeof contacts.$inferSelect;
