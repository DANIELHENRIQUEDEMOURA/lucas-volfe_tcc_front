import React, {useEffect, useState} from 'react';
import TextField from '@material-ui/core/TextField';
import Autocomplete from '@material-ui/lab/Autocomplete';
import {Box} from "@material-ui/core";

export default function SelectField(
    {
        watch, label, options, setValue, name, errors, optionValue='value', optionTitle='title', defaultValue=true
    }) {
    const [value, setValueSelect] = useState(watch(name) || defaultValue);

    useEffect(()=>{
        const val = options.filter(option => option[optionValue] === watch(name));
        if (val.length > 0)
            setValueSelect(val[0]);

    },[])

    return (<Box>
            {value && <Autocomplete
                value={value}
                defaultValue={defaultValue}
                onChange={(e, v) => {
                    // if (!v) v.value = {};
                    setValue(name, optionValue && v?.hasOwnProperty(optionValue) ? v[optionValue] : v);
                    setValueSelect(v || []);
                }}
                id={name}
                options={options}
                getOptionLabel={(option) => String(option[optionTitle] || '')}
                fullWidth
                renderInput={(params) => <TextField
                    {...params}
                    label={label}
                    error={!!errors[name]}
                    helperText={errors[name]?.message}
                    variant="outlined"
                />}
            /> }

        </Box>
    );
}
