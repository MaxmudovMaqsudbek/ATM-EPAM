const {pages} = require('../po');

describe('Get title of page', () => {

    beforeEach(async () => {
        await pages('dashboard').open();
    });

    it('Check the title of the page', async () => {
        //const title = await browser.getTitle();
        await expect(browser).toHaveTitle('Appointment Planner - Syncfusion Angular Components Showcase App');
        //console.log('Title of the page is: ' + title);
    })

    it('open the add-doctor modal', async ()=>{

        await pages('dashboard').sideMenu.item('doctors').click();
        await pages('doctors').doctorListHeader.addNewDoctorBtn.click();
        await expect(pages('doctors').addDoctorModal.rootEl).toBeDisplayed();
        //await $('button*=Cancel').click();
    })

    it('add a new doctor', async ()=>{
        await pages('dashboard').sideMenu.item('doctors').click();
        await pages('doctors').doctorListHeader.addNewDoctorBtn.click();
        await pages('doctors').addDoctorModal.rootEl.waitForDisplayed();

        await pages('doctors').addDoctorModal.input('name').setValue('John Doe');
        await pages('doctors').addDoctorModal.input('mobile').setValue('1112345678');
        await pages('doctors').addDoctorModal.input('email').setValue('test@gmail.com');
        await pages('doctors').addDoctorModal.input('education').setValue('MBBS');
        await pages('doctors').addDoctorModal.input('designation').setValue('Test');

        await pages('doctors').addDoctorModal.saveBtn.click();
        await expect(pages('doctors').addDoctorModal.rootEl).not.toBeDisplayed();

        await expect(pages('doctors').specialistCard(8).name).toHaveText('Dr. John Doe');
        await expect(pages('doctors').specialistCard(8).education).toHaveText('Mbbs', {ignoreCase:true});

    })

    it('Close the modal for adding a new doctor', async ()=>{

        await pages('dashboard').sideMenu.item('doctors').click();
        await pages('doctors').doctorListHeader.addNewDoctorBtn.click();
        await pages('doctors').addDoctorModal.rootEl.waitForDisplayed();
        await pages('doctors').addDoctorModal.closeBtn.click();
        await expect(pages('doctors').addDoctorModal.rootEl).not.toBeDisplayed();

    })
})