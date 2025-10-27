const BasePage = require('./base.page')
const {ListHeaderComponent, AddDoctorComponent, SpecialistCard} = require('../components');

class DoctorsPage extends BasePage {

    constructor(){
        super('/showcase/angular/appointmentplanner/#/doctors')
        this.doctorListHeader = new ListHeaderComponent();
        this.addDoctorModal = new AddDoctorComponent();
    }

    specialistCard(id){
        return new SpecialistCard(id);
    }
    
}

module.exports = DoctorsPage;