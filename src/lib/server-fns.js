const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const enquirySchema = z.object({
  name: z.string().min(2).max(120),
  phone: z.string().min(4).max(40),
  email: z.string().max(160).optional().default(""),
  eventDate: z.string().max(40).optional().default(""),
  location: z.string().max(160).optional().default(""),
  occasion: z.string().max(80).optional().default(""),
  items: z.array(z.string().max(80)).max(20).optional().default([]),
  colours: z.string().max(300).optional().default(""),
  message: z.string().max(2000).optional().default(""),
  inspirationName: z.string().max(200).optional().default(""),
});

export const submitEnquiry = createServerFn({ method: "POST" })
  .validator(enquirySchema)
  .handler(async ({ data, context }) => {
    const base44 = context.getBase44();
    const record = await db.entities.Enquiry.create({
      name: data.name,
      phone: data.phone,
      email: data.email,
      event_date: data.eventDate,
      location: data.location,
      occasion: data.occasion,
      items: data.items,
      outfit_colours: data.colours,
      message: data.message,
      inspiration_file: data.inspirationName,
      status: "new",
    });

    return { id: record.id };
  });