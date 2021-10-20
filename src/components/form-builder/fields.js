import React from 'react';
import {
    FormControl,
    InputLabel,
    TextField,
    FormHelperText
} from '@material-ui/core';
import Alert from '@material-ui/lab/Alert';

export const FORM_FIELD_TYPES = {
    TEXT: 'text',
    PASSWORD: 'password'
}

/**
 * Receive a field json object and generate the field component.
 * 
 * Ex: {id, name, label, description, defaultValue, required, error, type}
 * 
 * @param json field 
 * @returns Renderable field component.
 */
export default function FormFieldComponent({field, register}) {

    const renderFields = () => {

        if(field === undefined || field.length < 1) return (<Alert severity="info">Não há campos configurados para esse formulário.</Alert>);

        switch (field.type) {
            case FORM_FIELD_TYPES.TEXT: return renderTextField();
            default: return (<Alert severity="error">Erro ao renderizar campo do formulário!</Alert>);
        }
    }

    const renderTextField = () => {
        return (
            <FormControl>
                <TextField
                    {...register(field.name)}
                    error={!!field.error}
                    required={field.required}
                    id={field.id}
                    name={field.name}
                    label={field.label}
                    defaultValue={field?.defaultValue}
                    helperText={field.error?field.error:field.description}
                />
            </FormControl>
        );
    }

    return (renderFields());
}
