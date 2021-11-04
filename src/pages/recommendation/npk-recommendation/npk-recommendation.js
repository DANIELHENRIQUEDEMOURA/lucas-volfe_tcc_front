import React, {useCallback, useEffect, useState} from 'react';
import {Box, Card, CardContent, Grid, Tab, Tabs, Typography} from "@material-ui/core";
import {FORM_FIELD_TYPES} from "../../../components/form-builder/fields";
import validators from "../../../components/form-builder/validators";
import {FORM_BUTTON_TYPES} from "../../../components/form-builder/buttons";
import FormBuilderComponent from "../../../components/form-builder";
import {nitrogenOptions, organicFertilizerOptions, phosphateOptions, potashOptions} from "./options";
import ApiService from "../../../service";

function a11yProps(index) {
    return {
        id: `simple-tab-${index}`,
        'aria-controls': `simple-tabpanel-${index}`,
    };
}

export default function NpkRecommendation({}) {
    const [npkValue, setNpkValue] = useState();
    const [mineralValue, setMineralValue] = useState();
    const [tabValue, setTabValue] = useState(0);

    const fertilizers = {
        id: 'fertilizers',
        name: 'fertilizers',
        action: 'save-home',
        onChange: data=>console.log(data),
        fields: [
            {
                name: 'nitrogen',
                label: 'Nitrogenados',
                type: FORM_FIELD_TYPES.SELECT,
                options: nitrogenOptions,
                // validators: {
                //     required: validators.required(),
                // },
            },
            {
                name: 'phosphate',
                label: 'Fosfatados',
                type: FORM_FIELD_TYPES.SELECT,
                options: phosphateOptions,
                // validators: {
                //     required: validators.required(),
                // },
            },
            {
                name: 'potash',
                label: 'Potássicos',
                type: FORM_FIELD_TYPES.SELECT,
                options: potashOptions,
                // validators: {
                //     required: validators.required(),
                // },
            },
        ],
        buttons: [{
            name: 'submit',
            label: 'Enviar',
            type: FORM_BUTTON_TYPES.SUBMIT,
        }]
    }

    const organic = {
        id: 'organic',
        name: 'organic',
        action: 'save-home',
        onChange: data=>console.log(data),
        fields: [
            {
                name: 'organic_fertilizer_type',
                label: 'Tipo de fertilizante orgânico',
                type: FORM_FIELD_TYPES.SELECT,
                options: organicFertilizerOptions,
                validators: {
                    required: validators.required(),
                },
            },
            {
                name: 'dry_matter',
                label: 'Matéria seca',
                type: FORM_FIELD_TYPES.NUMBER,
                validators: {
                    required: validators.required(),
                },
            },
            {
                name: 'p2o5_dry_matter',
                label: 'Matéria seca P2O5',
                type: FORM_FIELD_TYPES.NUMBER,
                validators: {
                    required: validators.required(),
                },
            },
            {
                name: 'k2o_dry_matter',
                label: 'Matéria seca K2O',
                type: FORM_FIELD_TYPES.NUMBER,
                validators: {
                    required: validators.required(),
                },
            },
            {
                name: 'n_dry_matter',
                label: 'Matéria seca N',
                type: FORM_FIELD_TYPES.NUMBER,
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

    const onSubmit = useCallback(async (data) => {
        data.soilAnalysisId = 10;
        // const responseOrganic = await ApiService.post(data, 'organic-recommendation/');
        // setNpkValue(responseMineral.data);

        const responseMineral = await ApiService.post(data, 'mineral-recommendation/');
        if (responseMineral?.status !== 200) return;
        setNpkValue(responseMineral.data);
        setMineralValue(responseMineral.data);

    }, [])

    return (
        <Card>
            <CardContent>
                <Grid container spacing={2} alignItems={'stretch'}>
                    <Grid item xs={12}>
                        <Tabs value={tabValue} onChange={(event, newValue)=>setTabValue(newValue)}>
                            <Tab label="Fertilizantes mineriais" {...a11yProps(0)} />
                            <Tab label="Adubação Orgânica" {...a11yProps(1)} />
                        </Tabs>

                        <FormBuilderComponent
                            onSubmit={(data)=>onSubmit(data)}
                            form={tabValue === 0 ? fertilizers : organic}
                            elevation={0}
                        />
                    </Grid>
                    <Grid item xs={12}>
                        {mineralValue && <Card style={{height: '100%'}} elevation={0}>
                            <CardContent>
                                <Grid container spacing={2}>
                                    <Grid item xs={6}>
                                        <Box mb={2}>
                                            <Typography variant={'h5'}>Recomendação NPK</Typography>
                                        </Box>
                                        <Typography>Calcário: {npkValue?.liming?.limestone_type} {npkValue?.liming?.total_lime_to_apply_tn_hac} T/ha</Typography>
                                        <Typography>NPK
                                            ({npkValue?.npk?.formule.join('-')}): {npkValue?.npk?.total_tn_hac} Kg</Typography>
                                    </Grid>
                                    {tabValue === 0 ? <Grid item xs={6}>
                                            <Box mb={2}>
                                                <Typography variant={'h5'}>Fertilizantes mineriais</Typography>
                                            </Box>
                                            <Typography>{nitrogenOptions.find(op => op.value === Object.keys(mineralValue?.mineral?.n)[0]).title}: {Object.values(mineralValue?.mineral?.n)[0]} kg</Typography>
                                            <Typography>{phosphateOptions.find(op => op.value === Object.keys(mineralValue?.mineral?.p)[0]).title}: {Object.values(mineralValue?.mineral?.p)[0]} kg</Typography>
                                            <Typography>{potashOptions.find(op => op.value === Object.keys(mineralValue?.mineral?.k)[0]).title}: {Object.values(mineralValue?.mineral?.k)[0]} kg</Typography>
                                        </Grid> :
                                        <Grid item xs={6}>
                                            <Box mb={2}>
                                                <Typography variant={'h5'}>Adubação orgânica</Typography>
                                            </Box>
                                            <Typography>Uréia: 200 kg</Typography>
                                            <Typography>Cloreto de potássio: 134 kg</Typography>
                                            <Typography>Super simples: 656 kg</Typography>
                                        </Grid>}
                                </Grid>

                            </CardContent>
                        </Card>}
                    </Grid>
                </Grid>
            </CardContent>
        </Card>
    )
}
