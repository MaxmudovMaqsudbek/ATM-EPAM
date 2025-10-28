const BaseComponent = require("../common/base.component");
class AddDoctorComponent extends BaseComponent {
    
    constructor() {
        super('.new-doctor-dialog');     
    }
    /**
     * 
     * @param  name {'name'|'mobile'|'email'|'education'|'designation'} 
     * @returns 
     */
    input(name){
        const selectors = {
            name: '[name="Name"]',
            mobile: '[name="Mobile"]',
            email: '[name="Email"]',
            education: '[name="Education"]',
            designation: '[name="Designation"]',
        }
        return this.rootEl.$(selectors[name.toLowerCase()]);
    }
   
    get saveBtn(){
        return this.rootEl.$('.e-footer-content button.e-primary');
    }

    get closeBtn(){
        return this.rootEl.$('button*=Cancel');
    }
}

module.exports = AddDoctorComponent;