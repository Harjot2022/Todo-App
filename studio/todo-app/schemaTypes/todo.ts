import {defineType , defineField} from 'sanity';

export default defineType({
    name:'todo',
    title: 'Todo',
    type: 'document',

    fields:[
        defineField({
            name:'title',
            title: 'Title',
            type: 'string'
        })
    ]
})