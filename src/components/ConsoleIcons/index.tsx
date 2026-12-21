import React, {ReactElement} from 'react';
import {Icon} from '@iconify/react';
import * as ConsoleIcons from '@aivenio/aquarium/icons/index';
import agentIcon from './agentIcon';
import GatewayIcon from './gateway.svg';

// See the icons in https://aquarium-library.aiven.io/?path=/docs/data-display-icons--docs

// To use this component, type the label you see in the UI.
// For example, to insert the Event logs icon and label, use:
// <ConsoleLabel name="Event logs"/>

// The name parameter is case insensitive and ignores spaces.

function ConsoleIconWrapper({icon}): ReactElement {
  return <Icon height={22} className="icon" icon={icon} />;
}

export function ConsoleIcon({name}): ReactElement {
  let icon = ConsoleIcons[name];
  return <Icon height={22} className="icon" icon={icon} />;
}

export default function ConsoleLabel({name}): ReactElement {
  switch (name.toLowerCase().replace(/\s/g, '')) {
    case 'servicesettings':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.cog} /> <b>Service settings</b>
        </>
      );
    case 'organization':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.office} /> <b>Organization</b>
        </>
      );
    case 'organizations':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.office} /> <b>Organizations</b>
        </>
      );
    case 'authenticationpolicy':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.lock} /> <b>Authentication</b>
        </>
      );
    case 'idp':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.idNumber} />{' '}
          <b>Identity providers</b>
        </>
      );
    case 'domains':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.globeNetwork} /> <b>Domains</b>
        </>
      );
    case 'projects':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.projects} /> <b>Projects</b>
        </>
      );
    case 'projectsettings':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.cog} /> <b>Project settings</b>
        </>
      );
    case 'servicesettings':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.cog} /> <b>Service settings</b>
        </>
      );
    case 'moveproject':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.moveProject} />{' '}
          <b>Move project</b>
        </>
      );
    case 'integrations':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.integrations} />{' '}
          <b>Integrations</b>
        </>
      );
    case 'metrics':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.timelineAreaChart} />{' '}
          <b>Metrics</b>
        </>
      );
    case 'serviceusers':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.people} /> <b>Users</b>
        </>
      );
    case 'services':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.database} /> <b>Services</b>
        </>
      );
    case 'agents':
      return (
        <>
          <ConsoleIconWrapper icon={agentIcon} /> <b>Agents</b>
        </>
      );
    case 'agentoverview':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.dashboard} /> <b>Overview</b>
        </>
      );
    case 'agentschedules':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.time} /> <b>Agent schedules</b>
        </>
      );
    case 'newchat':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.plusCircle} /> <b>New chat</b>
        </>
      );
    case 'chathistory':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.chat} /> <b>Chat history</b>
        </>
      );
    case 'aiinsights':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.performance} />{' '}
          <b>AI insights</b>
        </>
      );
    case 'aigateway':
      return (
        <>
          <GatewayIcon className="icon" /> <b>AI gateway</b>
        </>
      );
    case 'sqleditor':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.console} /> <b>SQL editor</b>
        </>
      );
    case 'pgtables':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.table} /> <b>Tables</b>
        </>
      );
    case 'pgextensions':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.puzzlePiece} />{' '}
          <b>Extensions</b>
        </>
      );
    case 'openschemamap':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.map} /> <b>Open schema map</b>
        </>
      );
    case 'downloadorcopyresults':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.download} />{' '}
          <b>Download or copy results</b>
        </>
      );
    case 'generativeai':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.performance} />{' '}
          <b>Generative AI</b>
        </>
      );
    case 'querystatistics':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.queries} />{' '}
          <b>Query statistics</b>
        </>
      );
    case 'currentqueries':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.queries} />{' '}
          <b>Current queries</b>
        </>
      );
    case 'databases':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.database} /> <b>Databases</b>
        </>
      );
    case 'databasesandtables':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.database} />{' '}
          <b>Databases and tables</b>
        </>
      );
    case 'pools':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.pools} />{' '}
          <b>Connection pools</b>
        </>
      );
    case 'backups':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.dbBackup} /> <b>Backups</b>
        </>
      );
    case 'connect':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.database} /> <b>Connect</b>
        </>
      );
    case 'observe':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.timelineAreaChart} />{' '}
          <b>Observe</b>
        </>
      );
    case 'data':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.database} /> <b>Data</b>
        </>
      );
    case 'datamanagement':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.database} />{' '}
          <b>Data management</b>
        </>
      );
    case 'streammanagement':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.database02} />{' '}
          <b>Stream management</b>
        </>
      );
    case 'monitoring':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.timelineAreaChart} />{' '}
          <b>Monitoring</b>
        </>
      );
    case 'adminmonitoring':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.chart} /> <b>Monitoring</b>
        </>
      );
    case 'queriesandanalysis':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.queriesStatistics} />{' '}
          <b>Queries and analysis</b>
        </>
      );
    case 'backupsandrecovery':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.dbBackup} />{' '}
          <b>Backups and recovery</b>
        </>
      );
    case 'projectvpcs':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.cloud} /> <b>Project VPCs</b>
        </>
      );
    case 'networking':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.globeNetwork} />{' '}
          <b>Networking</b>
        </>
      );
    case 'usermanagement':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.user} /> <b>User management</b>
        </>
      );
    case 'configurationbackups':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.dbBackup} />{' '}
          <b>Configuration backups</b>
        </>
      );
    case 'kafkamanagement':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.kafkaTopic} />{' '}
          <b>Kafka management</b>
        </>
      );
    case 'security':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.shield} /> <b>Security</b>
        </>
      );
    case 'admin':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.cog} /> <b>Admin</b>
        </>
      );
    case 'servicetools':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.tools} /> <b>Service tools</b>
        </>
      );
    case 'eventlogs':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.properties} />{' '}
          <b>Event logs</b>
        </>
      );
    case 'overview':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.speedometer} /> <b>Overview</b>
        </>
      );
    case 'logs':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.properties} />{' '}
          <b>Event logs</b>
        </>
      );
    case 'runtimelogs':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.properties} />{' '}
          <b>Runtime logs</b>
        </>
      );
    case 'buildlogs':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.jobsAndData} />{' '}
          <b>Build logs</b>
        </>
      );
    case 'integrationendpoints':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.codeBlock} />{' '}
          <b>Integration endpoints</b>
        </>
      );
    case 'testconnection':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.code} /> <b>Test connection</b>
        </>
      );
    case 'vpcs':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.cloud} /> <b>VPCs</b>
        </>
      );
    case 'bringyourowncloud':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.cloud} />{' '}
          <b>Bring your own cloud</b>
        </>
      );
    case 'platformmanagement':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.grid} />{' '}
          <b>Platform management</b>
        </>
      );
    case 'eventlog':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.properties} /> <b>Event log</b>
        </>
      );
    case 'swapruntimeservices':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.swapHorizontal} />{' '}
          <b>Swap with an existing service</b>
        </>
      );
    case 'projectpermissions':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.managedUsers} />{' '}
          <b>Permissions</b>
        </>
      );
    case 'orgpermissions':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.blockedPerson} />{' '}
          <b>Permissions</b>
        </>
      );
    case 'users':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.people} /> <b>Users</b>
        </>
      );
    case 'makesuperadmin':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.superadmin} />{' '}
          <b>Make super admin</b>
        </>
      );
    case 'viewuserprofile':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.user} /> <b>View profile</b>
        </>
      );
    case 'userinformation':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.user} />{' '}
          <b>User information</b>
        </>
      );
    case 'userprofile':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.user} /> <b>User profile</b>
        </>
      );
    case 'referrals':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.gift} /> <b>Referrals</b>
        </>
      );
    case 'help':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.questionMark} /> <b>Help</b>
        </>
      );
    case 'supporttickets':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.lifeBuoy} /> <b>Support tickets</b>
        </>
      );
    case 'authenticationmethod':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.key} /> <b>Authentication</b>
        </>
      );
    case 'tokens':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.key} /> <b>Tokens</b>
        </>
      );
    case 'revokekey':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.banCircle} /> <b>Revoke key</b>
        </>
      );
    case 'editkey':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.edit} /> <b>Edit key</b>
        </>
      );
    case 'groups':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.people} /> <b>Groups</b>
        </>
      );
    case 'billing':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.bankAccount} /> <b>Billing</b>
        </>
      );
    case 'invoices':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.inbox} /> <b>Invoices</b>
        </>
      );
    case 'billinggroups':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.applications} />{' '}
          <b>Billing groups</b>
        </>
      );
    case 'paymentmethods':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.creditCard} />{' '}
          <b>Payment methods</b>
        </>
      );
    case 'billingaddress':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.deliveryLocation} />{' '}
          <b>Addresses</b>
        </>
      );
    case 'acl':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.key} /> <b>ACL</b>
        </>
      );
    case 'acls':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.key} /> <b>ACLs</b>
        </>
      );
    case 'quotas':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.settings} /> <b>Quotas</b>
        </>
      );
    case 'access&control':
    case 'accesscontrol':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.key} /> <b>Access & Control</b>
        </>
      );
    case 'managestream':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.kafkaTopic} />{' '}
          <b>Manage stream</b>
        </>
      );
    case 'topics':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.kafkaTopic} /> <b>Topics</b>
        </>
      );
    case 'connectors':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.gitCommit} /> <b>Connectors</b>
        </>
      );
    case 'datahubconnectors':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.dataflow02} />{' '}
          <b>Connectors</b>
        </>
      );
    case 'refreshlineage':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.dataflow01} />{' '}
          <b>Refresh lineage</b>
        </>
      );
    case 'schemas':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.dataflow03} /> <b>Schemas</b>
        </>
      );
    case 'storage':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.chart} /> <b>Storage</b>
        </>
      );
    case 'addusers':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.user} /> <b>Add users</b>
        </>
      );
    case 'addgroups':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.people} /> <b>Add groups</b>
        </>
      );
    case 'actions':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.more} /> <b>Actions</b>
        </>
      );
    case 'applicationusers':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.appUsers} />{' '}
          <b>Application users</b>
        </>
      );
    case 'viewappuserprofile':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.appUsers} />{' '}
          <b>View profile</b>
        </>
      );
    case 'filterlist':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.settings} /> <b>Filter list</b>
        </>
      );
    case 'download':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.download} /> <b>Download</b>
        </>
      );
    case 'restorefromsnapshot':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.download} />{' '}
          <b>Restore to this service</b>
        </>
      );
    case 'resetpassword':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.refresh} />{' '}
          <b>Reset password</b>
        </>
      );
    case 'reset':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.reset} />{' '}
          <b>Reset credentials</b>
        </>
      );
    case 'replacefile':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.refresh} /> <b>Replace file</b>
        </>
      );
    case 'downloadfile':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.download} />{' '}
          <b>Download file</b>
        </>
      );
    case 'editaclrules':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.edit} /> <b>Edit ACL rules </b>
        </>
      );
    case 'edittopic':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.edit} /> <b>Edit topic </b>
        </>
      );
    case 'editrepo':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.edit} /> <b>Edit repository</b>
        </>
      );
    case 'deletetopic':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.trash} /> <b>Delete topic</b>
        </>
      );
    case 'deleteacl':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.trash} /> <b>Delete ACL</b>
        </>
      );
    case 'deletedatabase':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.trash} />{' '}
          <b>Delete database</b>
        </>
      );
    case 'deletetable':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.trash} /> <b>Delete table</b>
        </>
      );
    case 'deletesnapshot':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.trash} />{' '}
          <b>Delete snapshot</b>
        </>
      );
    case 'disconnect':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.trash} /> <b>Disconnect</b>
        </>
      );
    case 'edit':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.edit} /> <b>Edit</b>
        </>
      );
    case 'rename':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.edit} /> <b>Rename</b>
        </>
      );
    case 'duplicateuser':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.duplicate} />{' '}
          <b>Duplicate user</b>
        </>
      );
    case 'deleteuser':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.trash} /> <b>Delete user</b>
        </>
      );
    case 'delete':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.trash} /> <b>Delete</b>
        </>
      );
    case 'remove':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.trash} /> <b>Remove</b>
        </>
      );
    case 'deactivateuser':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.trash} /> <b>Deactivate</b>
        </>
      );
    case 'delete':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.trash} />
        </>
      );
    case 'addconfigoptions':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.plusCircle} />{' '}
          <b>Add configuration options</b>
        </>
      );
    case 'addnew':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.add} /> <b>Add new</b>
        </>
      );
    case 'plus':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.plus} /> <b>Plus</b>
        </>
      );
    case 'addadvancedconfiguration':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.plusCircle} />{' '}
          <b>Add Advanced Configuration</b>
        </>
      );
    case 'advancedconfiguration':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.settings} />{' '}
          <b>Advanced configuration</b>
        </>
      );
    case 'add':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.plusCircle} />
        </>
      );
    case 'addtable':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.plusCircle} /> <b>Add table</b>
        </>
      );
    case 'kafkaTopic':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.kafkaTopic} />{' '}
          <b>Kafka Topic</b>
        </>
      );
    case 'tieredstorage':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.tiered} />{' '}
          <b>Tiered storage</b>
        </>
      );
    case 'clickhousetieredstorage':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.layers} />{' '}
          <b>Tiered storage</b>
        </>
      );
    case 'inklessstorage':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.tiered} />{' '}
          <b>Storage</b>
        </>
      );
    case 'editdatabase':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.edit} /> <b>Edit database</b>
        </>
      );
    case 'edittable':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.edit} /> <b>Edit table</b>
        </>
      );
    case 'editconfig':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.edit} /> <b>Edit</b>
        </>
      );
    case 'editappintegrationconfig':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.edit} /> <b>Configure</b>
        </>
      );
    case 'redeployapp':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.refresh} />{' '}
          <b>Deploy latest commit</b>
        </>
      );
    case 'governance':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.governance} />
          <b>Apache Kafka governance</b>
        </>
      );
    case 'grouprequests':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.people} />{' '}
          <b>Group requests</b>
        </>
      );
    case 'approvals':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.award} /> <b>Approvals</b>
        </>
      );
    case 'showpassword':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.eyeOpen} />{' '}
          <b>Show password</b>
        </>
      );
    case 'viewdetails':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.eyeOpen} /> <b>View details</b>
        </>
      );
    case 'copy':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.duplicate} /> <b>Copy</b>
        </>
      );
    case 'removerepo':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.trash} />{' '}
          <b>Remove repository</b>
        </>
      );
    case 'viewsnapshot':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.eyeOpen} />{' '}
          <b>View snapshot details</b>
        </>
      );
    case 'activatetieredstorage':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.database02} />{' '}
          <b>Activate tiered storage</b>
        </>
      );
    case 'queryeditor':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.queriesEditor} />
          <b>Query editor</b>
        </>
      );
    case 'queryinclickhouse':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.console} />{' '}
          <b>Query in ClickHouse</b>
        </>
      );
    case 'opensearchindexes':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.indexes} /> <b>Indexes</b>
        </>
      );
    case 'editversion':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.edit} /> <b>Change version</b>
        </>
      );
    case 'downarrow':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.chevronDown} />
        </>
      );
    case 'streamingcatalog':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.kafkaTopic} />
          <b>Streaming catalog</b>
        </>
      );
    case 'replicationflow':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.replicationFlow} />{' '}
          <b>Replication flows</b>
        </>
      );
    case 'snapshots':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.camera} /> <b>Snapshots</b>
        </>
      );
    case 'createsnapshot':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.camera} />{' '}
          <b>Create snapshot</b>
        </>
      );

    case 'disasterrecovery':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.disasterRecovery} />{' '}
          <b>Disaster recovery</b>
        </>
      );
    case 'resendinvite':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.send} /> <b>Resend invite</b>
        </>
      );
    case 'runtime':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.console} /> <b>Runtime</b>
        </>
      );
    case 'runtimeidp':
      return (
        <>
          <ConsoleIconWrapper icon={ConsoleIcons.lock} /> <b>Authentication</b>
        </>
      );

    default:
      return (
        <span style={{padding: 2, backgroundColor: 'red', color: '#ffffff'}}>
          Label not found
        </span>
      );
  }
}
