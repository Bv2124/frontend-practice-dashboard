import Tabs from "./Tabs";
import "./styles.css";

export default function App() {
  return (
    <main className="card">
      <h1>Compound components</h1>
      <Tabs defaultValue="account" onChange={(v) => console.log("1. changed to", v)}>
        <Tabs.List>
          <Tabs.Tab value="account">Account</Tabs.Tab>
          <Tabs.Tab value="billing">Billing</Tabs.Tab>
          <Tabs.Tab value="team">Team</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="account">Account settings</Tabs.Panel>
        <Tabs.Panel value="billing">Billing settings</Tabs.Panel>
        <Tabs.Panel value="team">Team members</Tabs.Panel>
      </Tabs>
    </main>
  );
}
