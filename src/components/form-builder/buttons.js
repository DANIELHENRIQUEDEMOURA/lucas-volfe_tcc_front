import React from 'react';
import {
    Button,
    ButtonGroup
} from '@material-ui/core';
import Alert from '@material-ui/lab/Alert';

export const FORM_BUTTON_TYPES = {
    SUBMIT: 'submit',
    CLEAR: 'clear',
    CANCEL: 'cancel',
    CUSTOM: 'custom'
}

/**
 * Receive a button json object and generate the button component.
 * 
 * Ex: {name, label, action, color, type}
 * 
 * @param json field 
 * @returns Renderable field component.
 */
export default function FormButtonComponent({button}) {

    const isActionValid = () => {

        if (button.type == FORM_BUTTON_TYPES.CUSTOM) {
            if (typeof button.action !== "function")
                return (<Alert severity="error">A ação para o botão customizado '{button.name}' precisa ser uma função válida!</Alert>);
        } else {
            if (typeof button.action !== "string")
                return (<Alert severity="error">A ação para o botão '{button.name}' precisa ser uma URL válida!</Alert>);
        }
    }
    const submitForm = (event) => {
        event.preventDefault(); //IMPLEMENTAR
    }
    const clearForm = (event) => {
        event.preventDefault(); //IMPLEMENTAR
    }
    const cancelForm = (event) => {
        event.preventDefault(); //IMPLEMENTAR
    }

    const renderButtons = () => {

        if(button == undefined || button.length < 1) return (<Alert severity="info">Não há botões configurados para esse formulário.</Alert>);

        switch (button.type) {
            case FORM_BUTTON_TYPES.SUBMIT: return renderSubmitButton();break;
            case FORM_BUTTON_TYPES.CLEAR: return renderClearButton();break;
            case FORM_BUTTON_TYPES.CANCEL: return renderCancelButton();break;
            case FORM_BUTTON_TYPES.CUSTOM: return renderCustomButton();break;
            default: return (<Alert severity="error">Erro ao renderizar botão do formulário!</Alert>);
        }
    }

    const renderSubmitButton = () => {
        if (isActionValid()) return (isActionValid());

        return (
            <Button
                id={button.name}
                name={button.name}
                variant="contained"
                color="primary"
                onClick={submitForm}>
                {button.label}
            </Button>
        );
    }

    const renderClearButton = () => {
        return (
            <Button
                id={button.name}
                name={button.name}
                variant="contained"
                onClick={clearForm}>
                {button.label}
            </Button>
        );
    }

    const renderCancelButton = () => {
        if (isActionValid()) return (isActionValid());
        
        return (
            <Button
                id={button.name}
                name={button.name}
                variant="contained"
                color="secondary"//NÃO ENTENDI COMO COLOCAR A COR 'tertiary' NO BOTÃO, JÁ ESTÁ NA THEME MAS NÃO VEM PRA CÁ
                onClick={cancelForm}>
                {button.label}
            </Button>
        );
    }

    const renderCustomButton = () => {
        if (isActionValid()) return (isActionValid());
        
        return (
            <Button
                id={button.name}
                name={button.name}
                variant="contained"
                color={button.color}
                onClick={button.action}>
                {button.label}
            </Button>
        );
    }

    

    return (<ButtonGroup>{renderButtons()}</ButtonGroup>);
}
