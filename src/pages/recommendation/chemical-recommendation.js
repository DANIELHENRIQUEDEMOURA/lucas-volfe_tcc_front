import React, { PureComponent } from 'react';
import {Box, Card, CardContent, CardHeader, Grid, Typography} from "@material-ui/core";
import ChemicalBar from "./chemical-bar";

const data = [
    {
        name: 'Page G',
        uv: 3490,
    },
];

export default function ChemicalRecommendation ({organic_matter_class, clay_class, potassium_class, phosphor_class}) {

    const prepClassifierValue = (value) => {
        switch (value) {
            case 'very_low':
                return 'veryLow';
            case 'very_high':
                return 'veryHigh';
            default:
                return value;
        }
    }

    return (
        <Card>
            <CardContent>
                <Typography variant={'h5'}>
                    Interpretação Química
                </Typography>
                <Grid container spacing={2}>
                    <Grid item xs={12}>
                        <Grid container spacing={2}>
                            <Grid item>
                                <Typography>Muito baixo</Typography>
                                <ChemicalBar indexClass={'veryLow'} legend />
                            </Grid>
                            <Grid item>
                                <Typography>Baixo</Typography>
                                <ChemicalBar indexClass={'low'} legend />
                            </Grid>
                            <Grid item>
                                <Typography>Médio</Typography>
                                <ChemicalBar indexClass={'medium'} legend />
                            </Grid>
                            <Grid item>
                                <Typography>Alto</Typography>
                                <ChemicalBar indexClass={'high'} legend />
                            </Grid>
                            <Grid item>
                                <Typography>Muito alto</Typography>
                                <ChemicalBar indexClass={'veryHigh'} legend />
                            </Grid>
                        </Grid>

                    </Grid>
                    <Grid item xs={12} md={6}>
                        <Typography>Argila:</Typography>
                        <ChemicalBar indexClass={
                            clay_class === 1 ? 'veryHigh' :
                            clay_class === 2 ? 'high' :
                            clay_class === 3 ? 'medium' : 'low'
                        } />
                    </Grid>
                    <Grid item xs={12} md={6}>
                        <Typography>Potássio:</Typography>
                        <ChemicalBar indexClass={prepClassifierValue(potassium_class)}/>
                    </Grid>
                    <Grid item xs={12} md={6}>
                        <Typography>Matéria orgânica:</Typography>
                        <ChemicalBar indexClass={prepClassifierValue(organic_matter_class)} />
                    </Grid>
                    <Grid item xs={12} md={6}>
                        <Typography>Fósforo:</Typography>
                        <ChemicalBar indexClass={prepClassifierValue(phosphor_class)} />
                    </Grid>
                </Grid>
            </CardContent>
        </Card>
        // <ResponsiveContainer width="100%" height="100%">

        // </ResponsiveContainer>
    );

}
