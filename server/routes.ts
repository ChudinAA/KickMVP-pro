import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactSchema } from "@shared/schema";
import { z } from "zod";

// Function to send message to Telegram
async function sendToTelegram(data: { name: string; email: string; message: string; phone?: string | null | undefined; projectType?: string | null | undefined }) {
  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!botToken || !chatId) {
    throw new Error("Telegram bot token or chat ID not configured");
  }

  const message = `🔔 Новое сообщение с сайта

👤 Имя: ${data.name}
📧 Email: ${data.email}
📞 Телефон: ${data.phone || 'Не указано'}
💼 Тип проекта: ${data.projectType || 'Не указано'}
💬 Сообщение:
${data.message}

━━━━━━━━━━━━━━━━━━━━━━━━━━
⏰ ${new Date().toLocaleString('ru-RU', { timeZone: 'Europe/Moscow' })}`;

  const telegramUrl = `https://api.telegram.org/bot${botToken}/sendMessage`;

  const response = await fetch(telegramUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      chat_id: chatId,
      text: message
    })
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(`Telegram API error: ${errorData.description || 'Unknown error'}`);
  }

  return await response.json();
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all projects
  app.get("/api/projects", async (req, res) => {
    try {
      const lang = req.query.lang as string || 'en';
      const projects = await storage.getProjects(lang);
      res.json(projects);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch projects" });
    }
  });

  // Get single project
  app.get("/api/projects/:id", async (req, res) => {
    try {
      const lang = req.query.lang as string || 'en';
      const project = await storage.getProject(req.params.id, lang);
      if (!project) {
        return res.status(404).json({ error: "Project not found" });
      }
      res.json(project);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch project" });
    }
  });

  // Create contact
  app.post("/api/contacts", async (req, res) => {
    try {
      const validatedData = insertContactSchema.parse(req.body);
      console.log("Contact form submission:", validatedData);

      // Send to Telegram
      await sendToTelegram(validatedData);

      // Return success response
      res.status(200).json({ 
        success: true, 
        message: "Ваше сообщение успешно отправлено! Мы свяжемся с вами в ближайшее время." 
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid input", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create contact" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}