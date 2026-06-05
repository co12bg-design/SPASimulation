const reservationFormView = () => `
<section>
  <h1>New Reservation</h1>

  <form id="reservation-form">

    <input
      type="date"
      name="date"
      required
    />

    <input
      type="time"
      name="startTime"
      required
    />

    <input
      type="time"
      name="endTime"
      required
    />

    <select name="spaceId">
      <option value="">Select a Space</option>
    </select>

    <textarea
      name="reason"
      placeholder="Reservation Reason"
    ></textarea>

    <button type="submit">
      Save Reservation
    </button>

  </form>
</section>
`;

export default reservationFormView;