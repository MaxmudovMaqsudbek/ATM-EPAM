const DashboardPage = require('./dashboard.page');
const DoctorsPage = require('./doctors.page')
/**
 * 
 * @param  name {'dashboard' | 'doctors'} 
 * @returns {DashboardPage | DoctorsPage}
 */
function pages(name){
    const item = {
        dashboard: new DashboardPage(),
        doctors: new DoctorsPage(),
    }
    return item[name.toLowerCase()];
}

module.exports = {
    DashboardPage,
    DoctorsPage,
    pages
}