import {useState} from "react";
const docs=["DRE","Balanço patrimonial","Balancete contábil","Demonstrativo de faturamento","Documentos cadastrais","Notas fiscais de compras"];
export default function App(){
 const [credit,setCredit]=useState("65000"),[company,setCompany]=useState(""),[cnpj,setCnpj]=useState(""),[address,setAddress]=useState(""),[selected,setSelected]=useState<string[]>([]),[message,setMessage]=useState("");
 return <main className="shell"><header><div className="eyebrow">MICRO-CAPSTONE · ENGENHARIA APLICADA EM IA</div><h1>Assistente de Análise Financeira</h1><p>Validação cadastral, evidências empresariais e avaliação de crédito assistida por IA.</p></header>
 <section className="panel"><h2>Dados da solicitação</h2><div className="grid">
 <label>Razão social<input value={company} onChange={e=>setCompany(e.target.value)} placeholder="Empresa fictícia Ltda."/></label>
 <label>CNPJ<input value={cnpj} onChange={e=>setCnpj(e.target.value)} placeholder="00.000.000/0000-00"/></label>
 <label className="wide">Endereço<input value={address} onChange={e=>setAddress(e.target.value)} placeholder="Rua, número, cidade e UF"/></label>
 <label>Crédito solicitado (R$)<input type="number" min="0" value={credit} onChange={e=>setCredit(e.target.value)}/></label></div>
 <div className="threshold">Serasa: {Number(credit)>50000?"consulta prevista (acima de R$ 50.000)":"não acionado pela regra de valor"}</div></section>
 <section className="panel"><h2>Documentos para análise</h2><p className="muted">Selecione os tipos que serão anexados na próxima etapa.</p><div className="checks">{docs.map(d=><label className="check" key={d}><input type="checkbox" checked={selected.includes(d)} onChange={e=>setSelected(s=>e.target.checked?[...s,d]:s.filter(x=>x!==d))}/>{d}</label>)}</div></section>
 <section className="panel"><h2>Fontes de validação previstas</h2><div className="sources">{["SEFAZ · Notas fiscais","Google · Endereço e imagens","DEPS · Consulta cadastral","Serasa · Crédito condicional","OpenAI · Interpretação documental"].map(x=><span key={x}>{x}</span>)}</div><p className="muted">Conectores ainda não integrados. Nenhuma consulta externa é realizada nesta versão.</p><button onClick={()=>setMessage("Interface inicial pronta para a próxima etapa de integração com a API.")}>Preparar análise</button>{message&&<p role="status">{message}</p>}</section>
 <footer>Protótipo acadêmico · Dados fictícios · Decisão final sob responsabilidade do analista.</footer></main>;
}
