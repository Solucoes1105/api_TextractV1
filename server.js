import express from 'express'
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.DATABASE_URL
const supabaseKey = process.env.SECRETKEY

const dataAtual = new Date()

export const supabase = createClient(supabaseUrl, supabaseKey)
const app = express()
app.use(express.json())

app.post('/API/V1/USOTEXTRACT', async (req, res) => {
    const { cliente, nome_processo, paginas_processadas } = req.body

    if (!cliente || !nome_processo || paginas_processadas === undefined) {
        return res.status(400).json({
            erro: 'Campos obrigatórios: cliente, nome_processo, paginas_processadas'
        })
    }

    if (typeof paginas_processadas !== 'number') {
        return res.status(400).json({
            erro: 'paginas_processadas deve ser um número'
        })
    }
    
    try {
        const { data, error } = await supabase
            .from('textract_logs')
            .insert({
                cliente: cliente,
                nome_processo: nome_processo,
                paginas_processadas: paginas_processadas,
                data: dataAtual
            })

        if (error) throw error

        return res.status(201).json(req.body)
    } catch (err) {
        console.error(err.message)
        return res.status(500).json({ erro: 'Erro ao gravar log' })
    }
})

app.listen(3030)