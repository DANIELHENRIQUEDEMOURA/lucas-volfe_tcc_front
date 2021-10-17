import * as React from 'react';
import {Box, Button, Card, CardContent, Grid, Input, Select, TextField} from "@material-ui/core";
import {useForm, Controller} from "react-hook-form";

export default function FarmFormPage() {
    const { control, handleSubmit } = useForm();
    const onSubmit = data => console.log(data);

    return (
        <Box display={'flex'} justifyContent={'center'} maxWidth={1}>
            <Box maxWidth={800}>
                <Card>
                    <CardContent>
                        <form onSubmit={handleSubmit(onSubmit)}>
                            <Grid container spacing={3}>
                                <Grid item>
                                    <Controller
                                        name="firstName"
                                        control={control}
                                        defaultValue=""
                                        render={({ field }) => <Input {...field} label={'Nome'}/>}
                                    />
                                </Grid>
                                <Grid item>
                                    <Controller
                                        name="iceCreamType"
                                        control={control}
                                        render={({ field }) => <Select
                                            {...field}
                                            options={[
                                                { value: "chocolate", label: "Chocolate" },
                                                { value: "strawberry", label: "Strawberry" },
                                                { value: "vanilla", label: "Vanilla" }
                                            ]}
                                        />}
                                    />
                                </Grid>
                                <Grid item>
                                    <TextField label="Outlined" variant="outlined" />
                                </Grid>
                                <Grid item>
                                    <TextField label="Outlined" variant="outlined" />
                                </Grid>
                                <Grid item>
                                    <TextField label="Outlined" variant="outlined" />
                                </Grid>
                                <Grid item>
                                    <TextField label="Outlined" variant="outlined" />
                                </Grid>
                            </Grid>
                            <Box width={1} display={'flex'} justifyContent={'flex-end'} mt={3}>
                                <Button type={'submit'} color={'primary'} variant="contained">Salvar</Button>
                            </Box>
                        </form>
                    </CardContent>
                </Card>
            </Box>
        </Box>

    );
}