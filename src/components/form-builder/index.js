import React from 'react';
import {makeStyles} from '@material-ui/core/styles';
import {
    Collapse,
    IconButton,
    Typography,
    FormControl
} from '@material-ui/core';
import {
    Close as CloseIcon,
    Delete as DeleteIcon
} from '@material-ui/icons';
import {
    Alert,
    AlertTitle
} from '@material-ui/lab';
import { useHistory } from "react-router-dom";

import FormFieldComponent from './fields';
import FormButtonComponent from './buttons';
import ApiService from "../../service";

export const FORM_BUILDER_STATE = {
    INSERT: 'insert',
    UPDATE: 'update'
}

const useStyles = makeStyles((theme) => ({
    root: {
        '& .MuiTextField-root': {
            width: '25ch',
        },
        '& > *': {
            margin: theme.spacing(1),
        },
    },
}));

/**
 * Receive a form json object and generate the form component.
 * 
 * Ex: {name, autoComplete, fields, buttons}
 * 
 * @param json field 
 * @returns Renderable field component.
 */
export default function FormBuilderComponent({form, formData}) {
    let history = useHistory();
    const formState = (formData)?FORM_BUILDER_STATE.UPDATE:FORM_BUILDER_STATE.INSERT;
    const classes = useStyles();
    const [open, setOpen] = React.useState(false);
    const [submitResult, setSubmitResult] = React.useState({});

    const getFormValues = (targetElements) => {
        let returnedValues = {};

        for (var element of targetElements) {
            if (element.name) returnedValues[element.name] = element.value;
        }

        return returnedValues;
    }

    const handleSubmitSuccess = (result) => {
        if (result.status !== 200) return handleSubmitError(result);

        setSubmitResult({
            severity: 'success',
            title: 'Sucesso!',
            message: 'Dados salvos com sucesso.'
        });
        setOpen(true);
    }
    
    const handleSubmitError = (error) => {
        if (error.fields) setFieldErrors(error.fields);

        setSubmitResult({
            severity: 'error',
            title: 'Erro!',
            message: error.message??'Erro ao salvar os dados.'
        });
        setOpen(true);
    }

    const handleDeleteSuccess = (result) => {
        history.goBack();
    }
    
    const handleDeleteError = (error) => {
        setSubmitResult({
            severity: 'error',
            title: 'Erro!',
            message: error.message??'Erro ao excluir os dados.'
        });
        setOpen(true);
    }

    const setFieldErrors = (fieldErrors) => {
        
        for (var error in fieldErrors) {
            let fieldIndex = form.fields.findIndex(element => element.name = error);
            form.fields[fieldIndex].error = fieldErrors[error];
        }
    }

    const submitForm = (event) => {
        event.preventDefault();
        let values = getFormValues(event.target.elements);
        ApiService.post(JSON.stringify(values), form.action)
            .then(
                handleSubmitSuccess,
                handleSubmitError
            );
    }

    const deleteRegistry = () => {
        
        if (formState == FORM_BUILDER_STATE.UPDATE) {
            ApiService.delete(formData[form.deleteKey], form.action)
                .then(
                    handleDeleteSuccess,
                    handleDeleteError
                );
        }
    }

    const renderFields = () => {
        var fields = [];
        for (var formFields of form.fields) {
            fields.push(<FormFieldComponent field={formFields} formData={formData} />);
        }
        return (fields);
    }

    const renderButtons = () => {
        var buttons = [];
        for (var formButtons of form.buttons) {
            buttons.push(<FormButtonComponent button={formButtons} />);
        }
        return (buttons);
    }

    return (
        <div className={classes.root}>
            <Collapse in={open}>
                <Alert severity={submitResult.severity}
                    action={
                        <IconButton
                            aria-label="close"
                            color="inherit"
                            size="small"
                            onClick={() => {setOpen(false)}}>
                            <CloseIcon fontSize="inherit" />
                        </IconButton>
                    }>
                    <AlertTitle>{submitResult.title}</AlertTitle>
                    {submitResult.message}
                </Alert>
            </Collapse>
            <Typography variant="h6" className={classes.root}>
                {(formState==FORM_BUILDER_STATE.INSERT?"Cadastrar":"Editar")}
                {formState==FORM_BUILDER_STATE.INSERT?null:(
                <IconButton
                    aria-label="close"
                    color="inherit"
                    size="small"
                    onClick={deleteRegistry}>
                    <DeleteIcon fontSize="inherit" />
                </IconButton>
                )}
            </Typography>
            <form onSubmit={submitForm}
                className={classes.root}
                autoComplete={form.autoComplete?'on':'off'}
                id={form.id}
                name={form.name}>
                <div className={classes.root}>{renderFields()}</div>
                <div className={classes.root}>{renderButtons()}</div>
            </form>
        </div>
    );
}
