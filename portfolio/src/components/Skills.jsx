import { FaAws, FaDatabase, FaWindows, FaServer, FaBoxArchive, FaUserShield, FaBolt, FaTerminal, FaRotate, FaFileLines, FaNetworkWired, FaCube, FaGears, FaWindowMaximize, FaCode, FaAsterisk } from 'react-icons/fa6'
import { SiPython, SiGnubash, SiUbuntu, SiGit, SiGithub, SiDocker, SiKubernetes, SiJenkins, SiTerraform, SiAnsible, SiGrafana } from 'react-icons/si'
import { core, practice } from '../data'
import Section from './Section'
// Each skill maps to [icon, colour].
const icons = {
  Python: [SiPython, '#4b9bd8'], SQL: [FaDatabase, '#5fb3c9'], Bash: [SiGnubash, '#7ccf5a'],
  'Linux (Ubuntu)': [SiUbuntu, '#e95420'], Windows: [FaWindows, '#2ea3f2'], Git: [SiGit, '#f05032'], GitHub: [SiGithub, '#eef0f4'],
  'TCP/IP': [FaNetworkWired], DNS: [FaNetworkWired], 'HTTP/HTTPS': [FaNetworkWired], 'IP addressing': [FaNetworkWired], Subnetting: [FaNetworkWired],
  'SOLIDWORKS API': [FaCube, '#e2453c'], 'SAP integration': [FaGears, '#1c9be8'], Tkinter: [FaWindowMaximize], JSON: [FaCode], Regex: [FaAsterisk],
  AWS: [FaAws, '#ff9900'], EC2: [FaServer, '#ff9900'], S3: [FaBoxArchive, '#6aaf35'], IAM: [FaUserShield, '#e0455a'], Lambda: [FaBolt, '#ff9900'], 'AWS CLI': [FaTerminal, '#ff9900'],
  'CI/CD': [FaRotate], Jenkins: [SiJenkins, '#d9675b'], Docker: [SiDocker, '#2496ed'], Kubernetes: [SiKubernetes, '#4a7ff0'],
  Terraform: [SiTerraform, '#8f6be8'], Ansible: [SiAnsible, '#eef0f4'], Grafana: [SiGrafana, '#f7931e'], Logging: [FaFileLines]
}
const Group = ({ title, data }) => (<div className="skillset"><h3>{title}</h3>
  <ul className="tiles">{Object.values(data).flat().map(s => {
    const [Icon, color = '#ff7a1a'] = icons[s] || [FaCode]
    return <li key={s}><Icon aria-hidden style={{ color }}/>{s}</li>
  })}</ul>
</div>)
export default function Skills() {
  return (<Section id="skills" title="Skills" note="Separated into what I work with and what I am still learning.">
    <Group title="Working skills" data={core}/><Group title="Learning and hands-on practice" data={practice}/>
  </Section>)
}
