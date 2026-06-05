const spaceView = () => `
<section>
  <h1>Spaces Management</h1>

  <button id="new-space">
    Add Space
  </button>

  <table>
    <thead>
      <tr>
        <th>ID</th>
        <th>Name</th>
        <th>Capacity</th>
        <th>Location</th>
      </tr>
    </thead>

    <tbody id="spaces-list">
    </tbody>
  </table>
</section>
`;

export default spaceView;