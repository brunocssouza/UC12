"use server"

import prisma from "@/lib/prisma"


export async function getContas() {

    try {
        const contas = await prisma.conta.findMany()
        return contas
    } catch (error) {
        return []
    }
}

export async function setConta(data: {nome:string, idade:number, telefone:string}) {
    try {
        const conta = await prisma.conta.create({
            data: {
                conta_nome: data.nome,
                conta_idade: data.idade,
                conta_telefone: data.telefone
            }
        })
        return conta
        
    } catch (error) {
        return null
    }
 }