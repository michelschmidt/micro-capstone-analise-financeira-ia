import {describe,expect,it} from "vitest";
import {findMissingDocuments,shouldQuerySerasa} from "../src/rules.js";
describe("Regra Serasa",()=>{
 it("não aciona abaixo de 50 mil",()=>expect(shouldQuerySerasa(49999.99)).toBe(false));
 it("não aciona em 50 mil exatos",()=>expect(shouldQuerySerasa(50000)).toBe(false));
 it("aciona acima de 50 mil",()=>expect(shouldQuerySerasa(50000.01)).toBe(true));
});
describe("Documentos",()=>{
 it("identifica documentos ausentes",()=>expect(findMissingDocuments(["DRE"])).toContain("BALANCO_PATRIMONIAL"));
});
