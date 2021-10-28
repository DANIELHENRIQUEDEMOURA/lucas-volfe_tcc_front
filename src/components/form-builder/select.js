import React, {useEffect, useState} from 'react';
import TextField from '@material-ui/core/TextField';
import Autocomplete from '@material-ui/lab/Autocomplete';
import {Box} from "@material-ui/core";

export default function SelectField({watch, label, options, setValue, name, defaultValue}) {
    const [value, setValueSelect] = useState(true);

    useEffect(()=>{
        setValueSelect(options.filter(option => option.value === watch(name))[0])
    },[])

    return (<Box>
            {value && <Autocomplete
                value={value}
                defaultValue={defaultValue}
                onChange={(e, v) => {
                    setValue(name, v?.value);
                    setValueSelect(v);
                }}
                id={name}
                options={options}
                getOptionLabel={(option) => option.title}
                fullWidth
                renderInput={(params) => <TextField {...params} label={label} variant="outlined" />}
            /> }

    </Box>

    );
}
