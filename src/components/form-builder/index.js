import React from 'react';
import {makeStyles} from '@material-ui/core/styles';

import FormFieldComponent from './fields';
import FormButtonComponent from './buttons';

const useStyles = makeStyles((theme) => ({
    root: {
        '& .MuiTextField-root': {
            width: '25ch',
        },
        '& > *': {
            margin: theme.spacing(1),
        },
    },
}));

/**
 * Receive a form json object and generate the form component.
 * 
 * Ex: {name, autoComplete, fields, buttons}
 * 
 * @param json field 
 * @returns Renderable field component.
 */
export default function FormBuilderComponent({form}) {
    const classes = useStyles();

    const renderFields = () => {
        var fields = [];
        for (var formFields of form.fields) {
            fields.push(<FormFieldComponent field={formFields} />);
        }
        return (fields);
    }
    const renderButtons = () => {
        var buttons = [];
        for (var formButtons of form.buttons) {
            buttons.push(<FormButtonComponent button={formButtons} />);
        }
        return (buttons);
    }

    return (
        <div className={classes.root}>
            <form className={classes.root} autoComplete={form.autoComplete?'on':'off'} id={form.name} name={form.name}>
                <div className={classes.root}>{renderFields()}</div>
                <div className={classes.root}>{renderButtons()}</div>
            </form>
        </div>
    );
}
