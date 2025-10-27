  function createSeats(degree:number) {  
  const seatCount = 40 + 20 * (degree - 1);
      let seats: object[] = [];
      for (let i = 0; i < seatCount; i++) {
        seats[i] = {
          seatNumber: i + 1,
          busy: false,
        };
      }
      return seats;
    }

    export default createSeats;