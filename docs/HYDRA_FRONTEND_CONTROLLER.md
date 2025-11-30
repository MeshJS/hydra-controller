# Hydra Frontend Controller Documentation

## Overview

The Hydra Frontend Controller is a comprehensive web interface for managing Hydra Head operations. This document provides detailed information about all functionalities and features available in the application.

---

## Table of Contents

1. [Connect](#connect)
2. [Initialize](#initialize)
3. [Commit](#commit)
4. [Transactions](#transactions)
5. [Decommit](#decommit)
6. [Incremental Commit](#incremental-commit)
7. [Additional Actions](#additional-actions)
   - [Close](#close)
   - [Contest](#contest)
   - [Fanout](#fanout)

---

## Connect

### Description
The first phase of the Hydra Head workflow where the UI establishes a connection to the Hydra node.

### Functionality
- **Node URL Input**: Each node card provides an input field for entering the Hydra node URL
- **Connect Button**: Located next to the URL input, allows users to establish connection to the node
- **Connection Status**: Visual indicator shows whether a node is "Active" (connected) or "Inactive" (disconnected)
- **Selection Restriction**: Only connected nodes can be selected for operations

### Usage
1. Enter the Hydra node URL in the "Node URL" input field
2. Click the "Connect" button
3. Wait for connection confirmation
4. Once connected, the node status changes to "Active" and becomes selectable

---

## Initialize

### Description
After committing, users can initialize the Hydra Head, which enables transaction capabilities.

### Functionality
- **Init Button**: Appears after connecting a node
- **Initialization Check**: System checks `headisInitializing` message from the node
- **Transaction Panel**: After initialization, a new transaction panel becomes available
- **Action Buttons**: Once Init is clicked, Close and Fanout buttons are displayed

### Workflow
1. **Connect** → Node is connected and active
2. **Click Init** → Initialization process begins
3. **System Check** → Verifies `headisInitializing` status from node
4. **Transaction Access** → NewTx panel becomes available for transactions
5. **Action Buttons** → Close and Fanout buttons appear after successful initialization

### UI Flow
```
Connect → Init Button → Click Init → Close & Fanout Buttons Available
```

---

## Commit

### Description
Commit operations allow users to commit funds to the Hydra Head using either a connected wallet or CLI key pairs.

### Commit Methods

#### 1. Commit with Connected Wallet
- **Single Node Limitation**: Can only commit and sign transactions from one Hydra node using a connected wallet
- **Wallet Integration**: Transactions are signed directly through the connected wallet
- **Simple Process**: Click "Commit" button after connecting wallet

#### 2. Commit with CLI Keys
- **Multi-Node Support**: Other Hydra nodes can commit using CLI keys
- **Required Inputs**:
  - **CLI Keys**: Cardano CLI key pairs
  - **UTXO Information**: Transaction hash (txhash) and index
- **Submission Process**:
  1. Click "Commit with keys" button
  2. Enter CLI keys in the input field
  3. Submit the keys
  4. System displays Init and Abort buttons
  5. Click "Commit" to trigger commit transaction from wallet

### UI Components
- **Commit Button**: Standard commit using connected wallet
- **Commit with Keys Button**: Opens CLI keys input field
- **CLI Keys Input**: Text field for entering CLI key pairs
- **Submit Button**: Submits CLI keys and enables commit action

### Workflow
```
Commit with Wallet:
Connect Wallet → Click Commit → Transaction Signed → Committed

Commit with CLI Keys:
Click "Commit with keys" → Enter CLI Keys → Submit → 
Click Commit → Transaction Signed with CLI Keys → Committed
```

---

## Transactions

### Description
Transaction management for Hydra Head operations, supporting both wallet-connected and CLI key-based transactions.

### Transaction Types

#### 1. Wallet-Connected Transactions
- **Signing Method**: Transactions are signed by the connected wallet
- **Input**: ADA amount to send
- **Process**:
  1. Enter ADA amount in the "Amount (ADA)" input field
  2. Click "Submit New Tx" button
  3. Wallet prompts for transaction signing
  4. New UTXO is created in the process
  5. Transaction is submitted to the Hydra Head

#### 2. CLI Key-Based Transactions
- **Signing Method**: Transactions are signed using saved Cardano CLI keys
- **Key Storage**: CLI keys submitted during commit phase are used
- **Process**:
  1. Transaction details are prepared
  2. System uses previously submitted CLI keys
  3. Transaction is signed and submitted automatically

### Transaction Features
- **Amount Input**: Simple numeric input for ADA amounts
- **Validation**: Ensures positive amounts before submission
- **Transaction History**: Right sidebar displays transaction history
- **Real-time Updates**: Transaction status updates in real-time

### UI Location
- **Transactions Tab**: Available in the Head Controller panel
- **New Transaction Input**: Located in the Transactions tab
- **Transaction History**: Displayed in the right sidebar

---

## Decommit

### Description
Decommit functionality allows users to remove committed funds from the Hydra Head.

### Functionality
- **Input Requirements**:
  - **Transaction Hash (Txhash)**: The hash of the transaction to decommit
  - **Index**: The UTXO index associated with the transaction
- **Deposit Period Timer**: Visual timer showing the remaining deposit period to recommit
- **Recommit Option**: Users can recommit during the deposit period

### Usage
1. Navigate to the Transactions tab in Head Controller
2. Enter the transaction hash in the "Decommit Transaction" input
3. Enter the UTXO index
4. Click "Decommit" button
5. Monitor the deposit period timer
6. Optionally recommit before the timer expires

### UI Components
- **Decommit Input**: Amount input field (similar to NewTx)
- **Decommit Button**: Triggers the decommit operation
- **Timer Display**: Shows remaining deposit period

---

## Incremental Commit

### Description
Allows users to commit additional funds to an existing Hydra Head.

### Functionality
- **Dashboard Display**: Incremental commit dashboard shows current head status
- **Reuse Commit Component**: Uses the same commit component as initial commit
- **Additional Funds**: Users can add more funds to the head incrementally

### Usage
1. Access the Incremental Commit dashboard
2. Review current head balance and status
3. Use the standard commit component
4. Enter additional ADA amount
5. Complete commit process (wallet or CLI keys)

### Features
- Same workflow as initial commit
- Tracks incremental additions
- Updates head balance in real-time

---

## Additional Actions

### Close

#### Description
Closes the Hydra Head, finalizing the current state.

#### Functionality
- **Head Closure**: Permanently closes the Hydra Head
- **State Finalization**: Locks the current state of the head
- **Access**: Available in the Head Management tab

#### Usage
1. Ensure head is initialized
2. Navigate to Head Management tab
3. Click "Close Head" button
4. Confirm closure action

#### UI Location
- **Head Management Tab**: Located in the Head Controller panel
- **Close Button**: Primary action button in the Head tab

---

### Contest

#### Description
Allows participants to contest a closed Hydra Head.

#### Functionality
- **Post-Closure Action**: Available after a head has been closed
- **Contest Period**: Can be initiated during the contest period
- **Dispute Resolution**: Used to challenge the closed head state

#### Usage
1. Head must be in closed state
2. Navigate to Head Management tab
3. Click "Contest" button
4. Follow contest resolution process

#### UI Location
- **Head Management Tab**: Secondary action button
- **Contest Button**: Available after head closure

---

### Fanout

#### Description
Finalizes the Hydra Head by distributing funds if no contest occurs.

#### Functionality
- **No Contest Requirement**: Only available if no contest has been initiated
- **Fund Distribution**: Distributes funds according to the final head state
- **Final Step**: Completes the Hydra Head lifecycle

#### Usage
1. Head must be closed
2. No active contest
3. Navigate to Head Management tab
4. Click "Fanout" button
5. Funds are distributed

#### UI Location
- **Head Management Tab**: Available after close and no contest
- **Fanout Button**: Final action in the head lifecycle

---

## UI Components Overview

### Node Cards
- **Display**: Shows Node ID (1, 2, 3, etc.)
- **Status**: Active/Inactive indicator
- **Balance**: Total UTXO Balance
- **Transactions**: Total transaction count
- **URL Input**: Node connection URL
- **Connect Button**: Establish connection
- **Action Buttons**: Init, Commit, Commit with keys, Close, Fanout

### Head Controller Panel
- **Location**: Right side of the dashboard
- **Tabs**:
  - **Transactions**: NewTx and Decommit
  - **Recovery**: Transaction recovery by hash
  - **Head**: Close, Contest, Fanout actions
  - **Snapshot**: SideLoadSnapshot functionality
- **Quick Actions**: Submit, Sync, Add Node

### Navigation
- **Left Sidebar**: Main navigation menu
- **Right Sidebar**: Transaction history (toggleable)
- **Navbar**: Theme toggle, notifications, wallet connection

---

## State Management

### Node States
1. **Disconnected**: Initial state, shows Connect button
2. **Connected**: Active state, shows Init button
3. **Initialized**: Shows Commit buttons and transaction options
4. **Committed**: Ready for transactions

### Head States
1. **Open**: Head is active and accepting transactions
2. **Closing**: Head closure initiated
3. **Closed**: Head is closed, Contest/Fanout available
4. **Contested**: Contest period active
5. **Fanout**: Final state, funds distributed

---

## Keyboard Shortcuts

- **Enter**: Submit forms (CLI keys, amounts)
- **Escape**: Close modals/dialogs

---

## Best Practices

1. **Connection**: Always verify node URL before connecting
2. **Commit**: Ensure sufficient balance before committing
3. **Transactions**: Double-check amounts before submitting
4. **Decommit**: Monitor deposit period timer carefully
5. **Close**: Verify all transactions are complete before closing
6. **Contest**: Only contest if there's a legitimate dispute
7. **Fanout**: Wait for contest period to expire before fanout

---

## Troubleshooting

### Connection Issues
- Verify node URL is correct
- Check network connectivity
- Ensure Hydra node is running

### Transaction Failures
- Verify sufficient balance
- Check transaction amounts are valid
- Ensure wallet is connected (for wallet transactions)
- Verify CLI keys are correct (for CLI transactions)

### Commit Issues
- Ensure node is connected and initialized
- Verify commit method (wallet vs CLI keys)
- Check UTXO availability

---

## Version Information

- **Application**: Hydra Flow Nexus
- **Version**: 1.0.0
- **Last Updated**: 2024

---

## Support

For issues or questions, please refer to the Hydra documentation or contact the development team.


