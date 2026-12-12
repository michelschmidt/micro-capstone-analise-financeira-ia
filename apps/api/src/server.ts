import express from "express";
import cors from "cors";
import { z } from "zod";
import { findMissingDocuments, shouldQuerySerasa } from "./rules.js";

const app = express();
app.use(cors());
app.use(express.json({ limit: "1mb" }));
const RequestSchema = z.object({
  cnpj: z.string().min(14).max(18),
  companyName: z.string().min(2),
  address: z.string().min(5),
  requestedCreditBrl: z.number().nonnegative(),
  documents: z.array(z.object({ documentType: z.string(), filename: z.string().min(1) })).default([])
});
app.get("/health", (_req,res) => res.json({status:"ok"}));
app.post("/analyses", (req,res) => {
  const parsed = RequestSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({error:"Dados inválidos",details:parsed.error.flatten()});
  const data = parsed.data;
  const missingDocuments = findMissingDocuments(data.documents.map(d=>d.documentType));
  const serasaTriggered = shouldQuerySerasa(data.requestedCreditBrl);
  return res.json({
    companyName:data.companyName, requestedCreditBrl:data.requestedCreditBrl,
    serasaTriggered, missingDocuments,
    externalChecks:{
      sefaz:"NOT_INTEGRATED", deps:"NOT_INTEGRATED", googleAddressEvidence:"NOT_INTEGRATED",
      serasa:serasaTriggered ? "TRIGGERED_NOT_INTEGRATED" : "NOT_REQUIRED_BY_THRESHOLD"
    },
    humanReviewRequired:true,
    status:missingDocuments.length ? "PENDING_DOCUMENTS" : "PENDING_EXTERNAL_VALIDATIONS",
    disclaimer:"Protótipo acadêmico. Nenhuma consulta externa real foi executada; isto não é decisão de crédito."
  });
});
const port = Number(process.env.PORT ?? 3001);
app.listen(port,()=>console.log(`API listening on http://localhost:${port}`));
