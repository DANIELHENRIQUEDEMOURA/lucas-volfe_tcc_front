import React from 'react';
import {
    Box,
    FormControl, Grid,
    TextField,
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
export default function FormFieldComponent({field, register, errors}) {

    const renderFields = () => {

        if(field === undefined || field.length < 1) return (<Alert severity="info">Não há campos configurados para esse formulário.</Alert>);

        switch (field.type) {
            case FORM_FIELD_TYPES.TEXT: return renderTextField();
            default: return (<Alert severity="error">Erro ao renderizar campo do formulário!</Alert>);
        }
    }

    const renderTextField = () => {
        return (
            <Grid item xs={12} sm={4} lg={3}>
                <TextField
                    {...register(field.name, field?.validators)}
                    error={!!errors[field?.name]}
                    id={field.id}
                    name={field.name}
                    label={field.label}
                    defaultValue={field?.defaultValue}
                    helperText={errors[field.name]?.message}
                />
            </Grid>
        );
    }

    return (renderFields());
}
