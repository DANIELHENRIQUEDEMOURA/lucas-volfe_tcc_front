import React from 'react';
import {makeStyles} from '@material-ui/core/styles';
import {
    Collapse,
    IconButton
} from '@material-ui/core';
import {Close as CloseIcon} from '@material-ui/icons';
import {
    Alert,
    AlertTitle
} from '@material-ui/lab';

import FormFieldComponent from './fields';
import FormButtonComponent from './buttons';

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
export default function FormBuilderComponent({form}) {
    const classes = useStyles();
    const [open, setOpen] = React.useState(false);
    const [submitResult, setSubmitResult] = React.useState({});

    const getSubmittedValues = (targetElements) => {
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

    const setFieldErrors = (fieldErrors) => {
        
        for (var error in fieldErrors) {
            let fieldIndex = form.fields.findIndex(element => element.name = error);
            form.fields[fieldIndex].error = fieldErrors[error];
        }
    }

    const submitForm = (event) => {
        event.preventDefault();
        let values = getSubmittedValues(event.target.elements);
        let requestOptions = {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(values)
        };
        fetch(`${process.env.REACT_APP_FRONT_URL}/${form.action}`, requestOptions)
            .then(response => response.json())
            .then(
                handleSubmitSuccess,
                handleSubmitError
            );
    }

    const renderFields = () => {
        var fields = [];
        for (var formFields of form.fields) {
            fields.push(<FormFieldComponent field={formFields} />);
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
