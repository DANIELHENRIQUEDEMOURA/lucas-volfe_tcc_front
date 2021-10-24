// *https://www.registers.service.gov.uk/registers/country/use-the-api*
import fetch from 'cross-fetch';
import React, {useEffect, useState} from 'react';
import TextField from '@material-ui/core/TextField';
import Autocomplete from '@material-ui/lab/Autocomplete';
import CircularProgress from '@material-ui/core/CircularProgress';
import {makeStyles} from "@material-ui/core/styles";
import ApiService from "../../service";


const useStyles = makeStyles((theme) => ({
    w100: {
        width: '100%'
    },
}));


function sleep(delay = 0) {
    return new Promise((resolve) => {
        setTimeout(resolve, delay);
    });
}

export default function AutoCompleteField(
{
    optionKey,
    watch,
    label,
    name,
    placeholder,
    path,
    setValue,
    register,
    validators={}
}
) {
    const [open, setOpen] = useState(false);
    const [options, setOptions] = useState([]);
    const [value, setValueAutoComplete] = useState();
    const [inputValue, setInputValue] = useState('');
    const [loading, setLoading] = useState(false);
    const classes = useStyles();

    const updateAutoComplete = async () => {
        if (inputValue.length < 2) return;
        setOpen(true);
        setLoading(true);
        const result = await ApiService.get(`${path}`, {searchTerm: inputValue});
        setLoading(false);
        if (result.status !== 200) return;
        setOptions(result.data);
    }

    const onClose = () => {
        setOpen(false);
        // setValue(name, value);
        console.log(options)
    }

    return (
        <Autocomplete
            value={value}
            inputValue={inputValue}
            onInputChange={(event, newInputValue) => {
                setInputValue(newInputValue);
            }}
            onChange={(event, newValue) => {
                setValue(name, newValue?.id);
                setValueAutoComplete(newValue);
            }}
            className={classes.w100}
            open={open}
            onOpen={updateAutoComplete}
            onClose={()=>onClose()}
            getOptionSelected={(option, value) => option.name === value.name}
            getOptionLabel={(option) => option[optionKey]}
            options={options}
            loading={loading}
            renderInput={(params) => (
                <TextField
                    {...params}
                    label={label}
                    variant="outlined"
                    InputProps={{
                        ...params.InputProps,
                        endAdornment: (
                            <React.Fragment>
                                {loading ? <CircularProgress color="inherit" size={20} /> : null}
                                {params.InputProps.endAdornment}
                            </React.Fragment>
                        ),
                    }}
                />
            )}
        />
    );
}
