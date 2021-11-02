import React, {useCallback, useState} from 'react';
import {Box, Button, Grid, TextField} from "@material-ui/core";
import FormBuilderComponent from "../../components/form-builder";
import {FORM_FIELD_TYPES} from "../../components/form-builder/fields";
import validators from "../../components/form-builder/validators";
import {DEFAULT_BUTTON_SET, FORM_BUTTON_TYPES} from "../../components/form-builder/buttons";
import ApiService from "../../service";
import ChemicalRecommendation from "./chemical-recommendation";
import NpkRecommendation from "./npk-recommendation/npk-recommendation";

export default function RecommendationPage() {
    const [gridOptions, setGridOptions] = useState([]);

    const onChangeFarm = useCallback(async (watch, setValue) => {
        const response = await ApiService.get('grid/search-grid-by-farm',{id: watch('farm').id})
        if (response?.status !== 200) return;
        setGridOptions(response.data);
    }, [])

    const getRecommendation = useCallback(async (data) => {
        console.log(data, data?.grid?.id)
        const response = await ApiService.get('grid/recommendation/'+ data?.grid?.id)
        if (response?.status !== 200) return;
    }, [])

    const onChange = (watch, setValue)=>{
        if(watch('farm'))
            onChangeFarm(watch, setValue);
    }

    const formMock = {
        id: 'form',
        name: 'form',
        action: 'save-home',
        fields: [
            {
                name: 'farm',
                label: 'Farm',
                type: FORM_FIELD_TYPES.AUTOCOMPLETE,
                path: 'farm/search-farm-by-name',
                optionKey: 'name',
                onChange
            },
            {
                name: 'grid',
                label: 'Grid',
                type: FORM_FIELD_TYPES.SELECT,
                options: gridOptions,
                optionValue: false,
                optionTitle: 'identifier',
                validators: {
                    required: validators.required(),
                },
            },
        ],
        buttons: [{
            name: 'submit',
            label: 'Enviar',
            type: FORM_BUTTON_TYPES.SUBMIT,
        }]
    }

    return <Grid container spacing={2}>
        <Grid xs={12}>
            <Box mb={2}>
                <FormBuilderComponent
                    title={'Selecione o grid'}
                    form={formMock}
                    onSubmit={(data)=>getRecommendation(data)}
                />
            </Box>
        </Grid>
        <Grid item xs={12}>
            <NpkRecommendation />
        </Grid>
        <Grid item xs={12}>
            <ChemicalRecommendation />
        </Grid>
    </Grid>
}
