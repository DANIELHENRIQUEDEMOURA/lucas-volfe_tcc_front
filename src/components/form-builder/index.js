import React, {useCallback, useEffect, useState} from 'react';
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
import {useForm} from "react-hook-form";
import {useHistory, useLocation} from "react-router-dom";
import ApiService from "../../service";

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

function useQuery() {
    return new URLSearchParams(useLocation().search);
}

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
    const [open, setOpen] = useState(false);
    const [submitResult, setSubmitResult] = useState({});
    const { register, handleSubmit, watch, setValue, reset, formState: { errors } } = useForm();
    let history = useHistory();
    let query = useQuery();
    const path = history?.location?.pathname.slice(6);
    const objectId = query.get('id');


    const getDataToPut = useCallback(async (id) => {
        const response = await ApiService.get(`${path}/${id}`);
        if (response.status !== 200)
            return;
        for (let [key, value] of Object.entries(response.data))
            setValue(key, value);

    },[])

    const getSubmittedValues = (targetElements) => {
        let returnedValues = {};

        for (var element of targetElements) {
            if (element.name) returnedValues[element.name] = element.value;
        }

        return returnedValues;
    }

    const handleSubmitSuccess = (result) => {
        // if (result.status !== 200) return handleSubmitError(result);
        if (!result?.id) return handleSubmitError(result);

        setSubmitResult({
            severity: 'success',
            title: 'Sucesso!',
            message: 'Dados salvos com sucesso.'
        });
        setOpen(true);
        history.push(history.location.pathname.replace('form', 'list'));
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
            method: objectId?'PUT':'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(values)
        };

        fetch(`${process.env.REACT_APP_FRONT_URL}${path}/${objectId?objectId+'/':''}`, requestOptions)
            .then(response => response.json())
            .then(
                handleSubmitSuccess,
                handleSubmitError
            );
    }

    const renderFields = () => {
        var fields = [];
        for (var formFields of form.fields) {
            fields.push(<FormFieldComponent key={formFields?.id} field={formFields} register={register} />);
        }
        return (fields);
    }

    const renderButtons = () => {
        var buttons = [];
        for (var formButtons of form.buttons) {
            buttons.push(<FormButtonComponent key={formButtons?.name} button={formButtons} />);
        }
        return (buttons);
    }

    useEffect(()=>{
        if (objectId)
            getDataToPut(objectId);

        return reset()
    },[]);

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
