const reservationView = () => `
<section>
  <h1>Reservations</h1>

  <button id="new-reservation">
    Create Reservation
  </button>

  <table>
    <thead>
      <tr>
        <th>User</th>
        <th>Space</th>
        <th>Date</th>
        <th>Status</th>
        <th>Actions</th>
      </tr>
    </thead>

    <tbody id="reservations-list">
    </tbody>
  </table>
</section>
`;

export default reservationView;