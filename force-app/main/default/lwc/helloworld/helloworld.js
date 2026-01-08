import { LightningElement } from 'lwc';

export default class Helloworld extends LightningElement {

    handleSave(){
        //alert('Button clicked');
        var loop = this.template.querySelectorAll('lightning-input');
        loop.forEach(function(element) {
            alert(element.label);
        },this);
    }
}