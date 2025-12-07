import app from './app';
import autoReturnBooking from './auto-run/auto.run';
import config from './config';
import initDB from './config/db';

//app connection
app;
// database connection
initDB();
// monitoring ren_end_date for every hour
autoReturnBooking();

app.listen(config.port, () => {
  console.log(`Example app listening on port ${config.port}`);
});
