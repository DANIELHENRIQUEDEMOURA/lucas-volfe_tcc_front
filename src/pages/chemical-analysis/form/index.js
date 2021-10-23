import * as React from 'react';
import {FORM_FIELD_TYPES} from "../../../components/form-builder/fields";
import {DEFAULT_BUTTON_SET} from "../../../components/form-builder/buttons";
import FormBuilderComponent from "../../../components/form-builder";
import validators from "../../../components/form-builder/validators";

export default function ChemicalAnalysisFormPage() {
    const formMock = {
        id: 'chemical-analysis',
        name: 'chemical-analysis',
        action: 'save-home',
        fields: [
            {
                name: 'farm',
                label: 'Farm',
                type: FORM_FIELD_TYPES.AUTOCOMPLETE,
                path: 'farm/search-farm-by-name',
                optionKey: 'name'
            },
            {
                name: 'grid',
                label: 'Grid',
                type: FORM_FIELD_TYPES.AUTOCOMPLETE,
                path: 'grid/search-grid-by-name'
            },
            {
                name: 'analysis_date',
                label: 'Data análise',
                type: FORM_FIELD_TYPES.DATE
            },
            {
                name: 'number_lab',
                label: 'Número laboratório',
                type: FORM_FIELD_TYPES.TEXT
            },

            // Liming
            {
                name: 'ph_water',
                label: 'Ph em água',
                type: FORM_FIELD_TYPES.NUMBER
            },
            {
                name: 'smp',
                label: 'Índice SMP',
                type: FORM_FIELD_TYPES.NUMBER
            },
            {
                name: 'relation_ca_mg',
                label: 'Relação Ca/Mg',
                type: FORM_FIELD_TYPES.NUMBER
            },

            // Nitrogen
            {
                name: 'clay',
                label: 'Argila',
                type: FORM_FIELD_TYPES.NUMBER
            },
            {
                name: 'organic_matter',
                label: 'Matéria orgânica',
                type: FORM_FIELD_TYPES.NUMBER
            },

            // Phosphor
            {
                name: 'p_mg_l',
                label: 'P mg/l',
                type: FORM_FIELD_TYPES.NUMBER
            },

            // Potassium
            {
                name: 'k_mg_l',
                label: 'K mg/l',
                type: FORM_FIELD_TYPES.NUMBER
            },
            {
                name: 'ctc_dm_3',
                label: 'CTC',
                type: FORM_FIELD_TYPES.NUMBER
            },
        ],
        buttons: DEFAULT_BUTTON_SET //ARRAY WITH THE BUTTONS TO ADD (SEE FormButtonComponent TO FIND DOC)
    }

    return <FormBuilderComponent form={formMock}/>
}