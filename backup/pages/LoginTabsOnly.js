import LoginTabs from "../components/LoginTabs";

export default function LoginTabsOnly() {
  return (
    <div style={{ maxWidth: 420 }}>
      <LoginTabs />
      <p>Select a tab above to continue.</p>
    </div>
  );
}
