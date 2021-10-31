import React, {useEffect, useState} from 'react';
import TextField from '@material-ui/core/TextField';
import Autocomplete from '@material-ui/lab/Autocomplete';
import {Box} from "@material-ui/core";

export default function SelectField(
    {
        watch, label, options, setValue, name, optionValue='value', optionTitle='title', defaultValue=true
    }) {
    const [value, setValueSelect] = useState(defaultValue);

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
                    setValue(name, v[optionValue]);
                    setValueSelect(v || []);
                }}
                id={name}
                options={options}
                getOptionLabel={(option) => String(option[optionTitle] || '')}
                fullWidth
                renderInput={(params) => <TextField {...params} label={label} variant="outlined" />}
            /> }

        </Box>
    );
}
