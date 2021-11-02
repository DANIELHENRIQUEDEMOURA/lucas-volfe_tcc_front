import React, { PureComponent } from 'react';
import {Box, Card, CardContent, CardHeader, Grid, Typography} from "@material-ui/core";
import ChemicalBar from "./chemical-bar";

const data = [
    {
        name: 'Page G',
        uv: 3490,
    },
];

export default function ChemicalRecommendation () {
    return (
        <Card>
            <CardContent>
                <Typography variant={'h5'}>
                    Interpretação Química
                </Typography>
                <Grid container spacing={2}>
                    <Grid item xs={6}>
                        <Typography>Argila (%): 1,00</Typography>
                        <ChemicalBar indexClass={'veryHigh'} />
                    </Grid>
                    <Grid item xs={6}>
                        <Typography>Boro (B, mg/dm³): 0,15</Typography>
                        <ChemicalBar indexClass={'medium'} />
                    </Grid>
                    <Grid item xs={6}>
                        <Typography>Enxofre (S, mg/dm³): 7,00</Typography>
                        <ChemicalBar indexClass={'high'} />
                    </Grid>
                    <Grid item xs={6}>
                        <Typography>Enxofre (S, mg/dm³): 7,00</Typography>
                        <ChemicalBar indexClass={'veryLow'} />
                    </Grid>
                </Grid>
            </CardContent>
        </Card>
        // <ResponsiveContainer width="100%" height="100%">

        // </ResponsiveContainer>
    );

}
