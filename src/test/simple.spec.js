const DashboardPage = require('../po/pages/dashboard.page');
const dashboardPage = new DashboardPage();
const DoctorsPage = require('../po/pages/doctors.page')
const doctorsPage = new DoctorsPage();
describe('Get title of page', () => {

    beforeEach(async () => {
        await dashboardPage.open();
    });

    it('Check the title of the page', async () => {
        //const title = await browser.getTitle();
        await expect(browser).toHaveTitle('Appointment Planner - Syncfusion Angular Components Showcase App');
        //console.log('Title of the page is: ' + title);
    })

    it('open the add-doctor modal', async ()=>{

        await dashboardPage.sideMenu.item('doctors').click();
        await doctorsPage.doctorListHeader.addNewDoctorBtn.click();
        await expect(doctorsPage.addDoctorModal.rootEl).toBeDisplayed();
        //await $('button*=Cancel').click();
    })

    it('add a new doctor', async ()=>{
        await dashboardPage.sideMenu.item('doctors').click();
        await doctorsPage.doctorListHeader.addNewDoctorBtn.click();
        await doctorsPage.addDoctorModal.rootEl.waitForDisplayed();

        await $('[name="Name"]').setValue('John Doe');
        await $('[name="Mobile"]').setValue('1112345678');
        await $('[name="Email"]').setValue('test@gmail.com');
        await $('[name="Education"]').setValue('MBBS');
        await $('[name="Designation"]').setValue('Test');

        await $('.e-footer-content button.e-primary').click();
        await expect(doctorsPage.addDoctorModal.rootEl).not.toBeDisplayed();

        await expect($('#Specialist_8').$('.name')).toHaveText('Dr. John Doe');
        await expect($('#Specialist_8').$('.education')).toHaveText('Mbbs', {ignoreCase:true});

    })

    it('Close the modal for adding a new doctor', async ()=>{

        await dashboardPage.sideMenu.item('doctors').click();
        await doctorsPage.doctorListHeader.addNewDoctorBtn.click();
        await doctorsPage.addDoctorModal.rootEl.waitForDisplayed();
        await $('button*=Cancel').click();
        await expect(doctorsPage.addDoctorModal.rootEl).not.toBeDisplayed();

    })
})