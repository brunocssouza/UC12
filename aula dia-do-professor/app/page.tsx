import Image from "next/image";
import { getContas, setConta } from "./api/conta";

export default async function Home() {

  const contas = await getContas()

  const criarConta = async () => {
    setConta({nome: "João", idade: 30, telefone: "123456789"})
  }
  criarConta()


  return (
    <div>
      <main>
        <h1>Lista de Usuários</h1>
        <ul>
          {contas.map((conta: any) => (
            <li key={conta.conta_id}>
              {conta.conta_nome} - {conta.conta_idade} anos - {conta.conta_telefone}
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
