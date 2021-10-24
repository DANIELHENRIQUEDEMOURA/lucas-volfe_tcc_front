import React, {useEffect, useState} from 'react';
import TextField from '@material-ui/core/TextField';
import Autocomplete from '@material-ui/lab/Autocomplete';
import {Box} from "@material-ui/core";

export default function SelectField({watch, label, options, setValue, name}) {
    const [value, setVal] = useState();

    // useEffect(() => {
    //     // console.log(watch(), options, name)
    //     // console.log(options.filter(option => option.value === watch(name)))
    //
    //     setVal(options.filter(option => option.value === watch(name))[0]);
    // }, [])
    // console.log(watch(), options, name)

    // console.log(watch(name), options, name)
    // console.log(options.filter(option => option.value === watch(name)))

    return (<Box>
            <Autocomplete
                // value={watch(name)}
                // value={value}
                value={options.filter(option => option.value === watch(name))[0]}
                onChange={(e, v) => {
                    // setVal(v);
                    setValue(name, v?.value);
                }}
                id={name}
                options={options}
                getOptionLabel={(option) => option.title}
                fullWidth
                renderInput={(params) => <TextField {...params} label={label} variant="outlined" />}
            />
    </Box>

    );
}
