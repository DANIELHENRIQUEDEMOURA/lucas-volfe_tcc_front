import * as React from 'react';
import {Box, TextField} from "@material-ui/core";

export default function FarmFormPage() {
    return (
        <Box
            component="form"
            sx={{
                '& > :not(style)': { m: 1, width: '25ch' },
            }}
            noValidate
            autoComplete="off"
        >
            <TextField label="Outlined" variant="outlined" />
            <TextField label="Filled" variant="filled" />
            <TextField label="Standard" variant="standard" />
        </Box>
    );
}