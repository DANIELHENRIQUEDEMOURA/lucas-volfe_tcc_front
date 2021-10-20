import React from 'react';
import {
    FormControl,
    TextField
} from '@material-ui/core';
import Alert from '@material-ui/lab/Alert';

export const FORM_FIELD_TYPES = {
    TEXT: 'text',
    PASSWORD: 'password',
    HIDDEN: 'hidden'
}

/**
 * Receive a field json object and generate the field component.
 * 
 * Ex: {id, name, label, description, defaultValue, required, error, type}
 * 
 * @param json field 
 * @returns Renderable field component.
 */
export default function FormFieldComponent({field, formData}) {

    const renderFields = () => {

        if(field == undefined || field.length < 1) return (<Alert severity="info">Não há campos configurados para esse formulário.</Alert>);

        switch (field.type) {
            case FORM_FIELD_TYPES.TEXT: return renderTextField();break;
            case FORM_FIELD_TYPES.HIDDEN: return renderHiddenField();break;
            default: return (<Alert severity="error">Erro ao renderizar campo do formulário!</Alert>);
        }
    }

    const findValueInFormData = () => {
        if (formData && formData[field.name]) {
            return formData[field.name];
        }
    }

    const renderTextField = () => {
        return (
            <FormControl>
                <TextField
                    error={field.error?true:false}
                    required={field.required}
                    id={field.id}
                    name={field.name}
                    label={field.label}
                    defaultValue={field.defaultValue}
                    value={findValueInFormData()}
                    helperText={field.error?field.error:field.description}
                />
            </FormControl>
        );
    }

    const renderHiddenField = () => {
        return (
            <FormControl>
                <input
                    type="hidden"
                    id={field.id}
                    name={field.name}
                    defaultValue={field.defaultValue}
                />
            </FormControl>
        );
    }

    return (renderFields());
}
