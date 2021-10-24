import React, {useCallback, useEffect, useState} from 'react';
import {makeStyles} from '@material-ui/core/styles';
import {
    Box,
    Card, CardContent, CardHeader,
    Collapse, Grid,
    IconButton, Typography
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
import SnackBarComponent from "../shared/snack-bar";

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
export default function FormBuilderComponent({form, title}) {
    const [openSnackBar, setOpenSnackBar] = useState(false);
    const [severitySnackBar, setSeveritySnackBar] = useState('success');

    const { register, handleSubmit, watch, setValue, reset, formState: { errors } } = useForm();
    let history = useHistory();
    let query = useQuery();
    const path = history?.location?.pathname.slice(6);
    const objectId = query.get('id');

    const getDataToPut = useCallback(async (id) => {
        const response = await ApiService.get(`${path}/${id}/`);
        if (response.status !== 200)
            return;
        for (let [key, value] of Object.entries(response.data))
            setValue(key, value);

    },[])

    const handleSubmitSuccess = (result) => {
        if (result?.status !== 200 && result?.status !== 201) return handleSubmitError(result);
        history.push(history.location.pathname.replace('form', 'list'));
    }
    
    const handleSubmitError = (error) => {
        setSeveritySnackBar('danger');
        setOpenSnackBar(true);
    }

    const submitForm = async (data) => {
        let response;
        if (objectId)
            response = await ApiService.put(data, `${path}/${objectId}/`);
        else
            response = await ApiService.post(data, `${path}/`);

        handleSubmitSuccess(response);
    }

    const renderFields = () => {
        var fields = [];
        for (var formFields of form.fields) {
            fields.push(<FormFieldComponent
                key={formFields?.id}
                setValue={setValue}
                watch={watch}
                field={formFields}
                register={register}
                errors={errors}
            />);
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
        <Box width={1} display={'flex'} justifyContent={'center'}>
            <Box maxWidth={1000}>
                <Card>
                    <CardContent>
                        <Box mb={2}>
                            <Typography component="h1" variant="h5">
                                {title}
                            </Typography>
                        </Box>
                        <form onSubmit={handleSubmit(submitForm)}
                              autoComplete={form.autoComplete?'on':'off'}
                              id={form.id}
                              name={form.name}>
                            <Grid container spacing={2}>
                                {renderFields()}
                            </Grid>
                            <Box mt={2} display={'flex'} justifyContent={'flex-end'}>{renderButtons()}</Box>
                        </form>
                    </CardContent>
                    <SnackBarComponent open={openSnackBar} severity={severitySnackBar}/>
                </Card>
            </Box>
        </Box>

    );
}
