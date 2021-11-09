import React from 'react';
import {Box, Card, CardContent, Grid, Typography} from "@material-ui/core";

export default function SoilClassDefinition({data}) {
    return (
        <Card style={{height: '100%'}}>
            <CardContent>
                <Typography variant={'h5'}>
                    Classe Textural do Solo
                </Typography>
                <Grid container>
                    <Grid item xs={12} md={6}>
                        <Grid item xs={12} md={6}>
                            <Typography>Argila: {data?.clay}%</Typography>
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <Typography>Silte: {data?.silt}%</Typography>
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <Typography>Areia: {data?.sand}%</Typography>
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <Typography>Nome Geral: {data?.general_name}</Typography>
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <Typography>Textura: {data?.texture}</Typography>
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <Typography>Classe Textural: {data?.texture_class}</Typography>
                        </Grid>
                    </Grid>
                    <Grid item xs={12} md={6}>
                        
                    </Grid>
                </Grid>
            </CardContent>
        </Card>
    )
}
