import { Eventos } from './events.models.js';

export const getEventAll = async (req, res) => {
    try {
        const filters = req.query
        const events = await Eventos.findAll( {
            where: {
                fecha : filters.fecha
            }
        })
        return res.status(200).json(events)
    } catch (error) {
        return res.status(500).json({ message: 'Error', error })
    }
}

export const createEvent = async (req, res) => {
    try {
        const values = req.body
        const { nombreEvento } = req.body
        const exists = await Eventos.findOne({
            where: { nombreEvento: nombreEvento }
        })
        if (exists) {
            return res.status(500).json({ message: 'Ya existe el Evento' })
        }
        const newEvent = await Eventos.create({ ...values })

        if (!!newEvent) {
            return res.status(200).json(newEvent)
        }

        res.status(500).json({ message: 'No se pudo crear el Evento' })

    } catch (error) {
        return res.status(500).json({ message: 'Error', error })
    }
}

export const updateEvent = async (req, res) => {
    try {
        const { id } = req.params
        const data = req.body
        const event = await Eventos.findByPk(id)
        if (!event) return res.status(500).json({ message: 'No se encontro evento para editar'}) 

        if( data.creadoPor !== event.creadoPor ) {
            return res.status(500).json({message: 'Solo editable con el creador del Evento'})
        }
        await event.set({
        ...data
        })
        await event.save()
        res.status(200).json(event)
    } catch (error) {
        return res.status(500).json({ message: 'Error', error })
    }
}


export const deleteEvent = async (req, res) => {
    try {
        const { id, userId } = req.params
        const event = await Eventos.findByPk(id)
        if (!event) return res.status(500).json({ message: 'No se encontro evento para eliminar'}) 
        if (userId !== event.creadoPor) {
            return res.status(500).json({ message: 'No tiene permisos para poder eliminar este Evento'})
        }
        await event.destroy()
        return res.status(200).json({ message: `Evento ${id} eliminado correctamente` })
    } catch (error) {
        return res.status(500).json({ message: 'Error', error })
    }
}