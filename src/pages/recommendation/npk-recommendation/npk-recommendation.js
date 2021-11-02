import React from 'react';
import {Box, Card, CardContent, Grid, Typography} from "@material-ui/core";
import {FORM_FIELD_TYPES} from "../../../components/form-builder/fields";
import validators from "../../../components/form-builder/validators";
import {FORM_BUTTON_TYPES} from "../../../components/form-builder/buttons";
import FormBuilderComponent from "../../../components/form-builder";
import {nitrogenOptions, phosphateOptions, potashOptions} from "./options";

export default function NpkRecommendation({}) {
    const formMock = {
        id: 'form',
        name: 'form',
        action: 'save-home',
        fields: [
            {
                name: 'nitrogen',
                label: 'Nitrogenados',
                type: FORM_FIELD_TYPES.SELECT,
                options: nitrogenOptions,
                validators: {
                    required: validators.required(),
                },
            },
            {
                name: 'phosphate',
                label: 'Fosfatados',
                type: FORM_FIELD_TYPES.SELECT,
                options: phosphateOptions,
                validators: {
                    required: validators.required(),
                },
            },
            {
                name: 'potash',
                label: 'Potássicos',
                type: FORM_FIELD_TYPES.SELECT,
                options: potashOptions,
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

    return (
        <Grid container spacing={2} alignItems={'stretch'}>
            <Grid item xs={5}>
                <FormBuilderComponent
                    onSubmit={(data)=>console.log(data)}
                    title={'Adubação Orgânica'}
                    form={formMock} />
            </Grid>
            <Grid item xs={7}>
                <Card style={{height: '100%'}}>
                    <CardContent>
                        <Grid container>
                            <Grid item xs={6}>
                                <Box mb={2}>
                                    <Typography variant={'h5'}>Recomendação NPK</Typography>
                                </Box>
                                <Typography>Calcário Magnesiano: 1,87 T/ha</Typography>
                                <Typography>NPK (9-33-12): 333 Kg</Typography>
                            </Grid>
                            <Grid item xs={6}>
                                <Box mb={2}>
                                    <Typography variant={'h5'}>Nutrientes Orgânicos</Typography>
                                </Box>
                                <Typography>Calcário Magnesiano: 1,87 T/ha</Typography>
                                <Typography>NPK (9-33-12): 333 Kg</Typography>
                            </Grid>
                        </Grid>

                    </CardContent>
                </Card>
            </Grid>
        </Grid>
    )
}
