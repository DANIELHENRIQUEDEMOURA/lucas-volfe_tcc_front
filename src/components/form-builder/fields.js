import React from 'react';
import {
    Grid,
    TextField,
} from '@material-ui/core';
import Alert from '@material-ui/lab/Alert';
import {KeyboardDatePicker, MuiPickersUtilsProvider} from "@material-ui/pickers";
import DateFnsUtils from "@date-io/date-fns";
import {ptBR} from "date-fns/locale";
import {makeStyles} from "@material-ui/core/styles";
import AutoCompleteField from "./autocomplete";
import {Autocomplete} from "@material-ui/lab";
import SelectField from "./select";

export const FORM_FIELD_TYPES = {
    SELECT: 'select',
    TEXT: 'text',
    AUTOCOMPLETE: 'autocomplete',
    PASSWORD: 'password',
    DATE: 'date',
    NUMBER: 'number',
    EMAIL: 'email'
}

const useStyles = makeStyles((theme) => ({
    w100: {
        width: '100%'
    },
}));

/**
 * Receive a field json object and generate the field component.
 * 
 * Ex: {id, name, label, description, defaultValue, required, error, type}
 * 
 * @param json field 
 * @returns Renderable field component.
 */
export default function FormFieldComponent({field, register, errors, setValue, watch, control}) {
    const classes = useStyles();

    const renderFields = () => {

        if(field === undefined || field.length < 1) return (<Alert severity="info">Não há campos configurados para esse formulário.</Alert>);

        switch (field.type) {
            case FORM_FIELD_TYPES.TEXT:
            case FORM_FIELD_TYPES.NUMBER:
            case FORM_FIELD_TYPES.EMAIL:
                return renderTextField();
            case FORM_FIELD_TYPES.DATE:
                return renderDateField();
            case FORM_FIELD_TYPES.AUTOCOMPLETE:
                return autoCompleteField();
            case FORM_FIELD_TYPES.SELECT:
                return selectField();
            default: return (<Alert severity="error">Erro ao renderizar campo do formulário!</Alert>);
        }
    }

    const renderTextField = () => {
        return (
            <Grid item xs={12} sm={4} lg={3}>
                <TextField
                    {...register(field.name, field?.validators)}
                    id={field.id}
                    name={field.name}
                    label={field.label}
                    type={field.type}
                    defaultValue={field?.defaultValue}
                    error={!!errors[field?.name]}
                    helperText={errors[field.name]?.message}
                    variant="outlined"
                    fullWidth
                />
            </Grid>
        );
    }

    const renderDateField = () => {
        return (
            <Grid item xs={12} sm={4} lg={3}>
                <MuiPickersUtilsProvider utils={DateFnsUtils} locale={ptBR}>
                    <KeyboardDatePicker
                        disabled={field.readOnly}
                        variant={'inline'}
                        inputVariant="outlined"
                        format="dd/MM/yyyy"
                        label={field.label || field.name}
                        value={watch(field.name)}
                        onChange={(date, value) => setValue(field.name, date)}
                        className={classes.w100}
                    />
                </MuiPickersUtilsProvider>
            </Grid>
        );
    }

    const autoCompleteField = () => {
        return (
            <Grid item xs={12} sm={4} lg={3}>
                {/*<AutocompleteAsynchronous*/}
                {/*    {...field}*/}
                {/*    watch={watch}*/}
                {/*    register={register}*/}
                {/*    control={control}*/}
                {/*    setMainValue={setValue}*/}
                {/*/>*/}
                <AutoCompleteField
                    setValue={setValue}
                    watch={watch}
                    register={register}
                    {...field}/>
            </Grid>
        );
    }

    const selectField = () => {
        return (
            <Grid item xs={12} sm={4} lg={3}>
                {/*{field?.options && <SelectField watch={watch} {...field} setValue={setValue}/>}*/}
                <Autocomplete
                    // value={watch(field.name)}
                    // value={field?.options.filter(option => option.value === watch(field.name))[0]}
                    onChange={(e, value) => setValue(field.name, value?.value)}
                    id={field.name}
                    options={field.options}
                    getOptionLabel={(option) => option.title}
                    fullWidth
                    renderInput={(params) => <TextField {...params} label={field.label} variant="outlined" />}
                />
            </Grid>
        )
    }

    return (renderFields());
}
