const forbiddenView = () => `
<section>
  <h1>403 - Access Denied</h1>
  <p>You do not have permission to access this page.</p>
</section>
`;
if (
  path !== "/" &&
  !authGuard()
) {
  navigateTo("/");
  return;
}

export default forbiddenView;