import * as React from 'react';

import FormBuilderComponent from '../../../components/form-builder';
import {FORM_FIELD_TYPES} from '../../../components/form-builder/fields';
import {DEFAULT_BUTTON_SET} from '../../../components/form-builder/buttons';

export default function FarmFormPage() {
    const formData = null; //PRECISA IMPLEMENTAR A PARTE QUE SETA ESSE FORM DATA PARA A EDIÇÃO DO REGISTRO
    const farmForm = {
        id: 'form_farm',
        name: 'form_farm',
        action: 'farm',
        deleteKey: 'id',
        fields: [
            {
                id: 'farm_id',
                name: 'id',
                label: 'Id',
                description: 'O ID interno da propriedade',
                type: FORM_FIELD_TYPES.HIDDEN
            },
            {
                id: 'farm_name',
                name: 'name',
                label: 'Nome',
                description: 'O Nome da propriedade.',
                required: true,
                type: FORM_FIELD_TYPES.TEXT
            }
        ],
        buttons: DEFAULT_BUTTON_SET
    }

    return (
        <FormBuilderComponent form={farmForm} formData={formData} />
    );
}