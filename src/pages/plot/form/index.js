import * as React from 'react';

import FormBuilderComponent from '../../../components/form-builder';
import {FORM_FIELD_TYPES} from '../../../components/form-builder/fields';
import {DEFAULT_BUTTON_SET} from '../../../components/form-builder/buttons';

export default function PlotFormPage() {
    const formData = null; //PRECISA IMPLEMENTAR A PARTE QUE SETA ESSE FORM DATA PARA A EDIÇÃO DO REGISTRO
    const plotForm = {
        id: 'form_farm',
        name: 'form_farm',
        action: 'farm',
        deleteKey: 'id',
        fields: [
            {
                id: 'plot_id',
                name: 'id',
                label: 'Id',
                description: 'O ID interno do talhão',
                type: FORM_FIELD_TYPES.HIDDEN
            },
            {
                id: 'cultivation_year',
                name: 'cultivation_year',
                label: 'Ano Agrícola',
                description: 'Ano Agrícola',
                required: true,
                type: FORM_FIELD_TYPES.TEXT //SELECT OPTION
            },
            {
                id: 'plant_density',
                name: 'plant_density',
                label: 'Densidade da Planta',
                description: 'Densidade da Planta',
                required: true,
                type: FORM_FIELD_TYPES.TEXT
            },
            {
                id: 'handdle_system',
                name: 'handdle_system',
                label: 'Sistema de Manejo',
                description: 'Sistema de Manejo',
                required: true,
                type: FORM_FIELD_TYPES.TEXT //SELECT OPTIONS
            },
            {
                id: 'soil_compact',
                name: 'soil_compact',
                label: 'Compactação do Solo',
                description: 'Compactação do Solo',
                required: true,
                type: FORM_FIELD_TYPES.TEXT
            },
            {
                id: 'profit_expectations',
                name: 'profit_expectations',
                label: 'Expectativa de Rendimento',
                description: 'Expectativa de Rendimento',
                required: true,
                type: FORM_FIELD_TYPES.TEXT //QUANTITY FIELD
            },
            {
                id: 'previous_cultivation',
                name: 'previous_cultivation',
                label: 'Cultura Antecessora',
                description: 'Cultura Antecessora',
                required: true,
                type: FORM_FIELD_TYPES.TEXT //SELECT OPTIONS
            },
            {
                id: 'applied_prnt',
                name: 'applied_prnt',
                label: 'PRNT Aplicado',
                description: 'PRNT Aplicado',
                required: true,
                type: FORM_FIELD_TYPES.TEXT
            },
            {
                id: '1_2_cultivation',
                name: '1_2_cultivation',
                label: '1-2 Cultivo',
                description: '1-2 Cultivo',
                required: true,
                type: FORM_FIELD_TYPES.TEXT
            },
            {
                id: 'current_cultivation',
                name: 'current_cultivation',
                label: 'Cultura Vigente',
                description: 'Cultura Vigente',
                required: true,
                type: FORM_FIELD_TYPES.TEXT //SELECT OPTIONS
            }
        ],
        buttons: DEFAULT_BUTTON_SET
    }

    return (
        <FormBuilderComponent form={plotForm} formData={formData} />
    );
}