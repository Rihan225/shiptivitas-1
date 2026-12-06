
import React from 'react';
import Dragula from 'dragula';
import 'dragula/dist/dragula.css';
import Swimlane from './Swimlane';
import './Board.css';

export default class Board extends React.Component {
  constructor(props) {
    super(props);

    const clients = this.getClients().map(client => ({
      ...client,
      status: 'backlog',
    }));

    this.state = {
      clients: {
        backlog: clients,
        inProgress: [],
        complete: [],
      }
    };

    this.swimlanes = {
      backlog: React.createRef(),
      inProgress: React.createRef(),
      complete: React.createRef(),
    };

    this.handleDrop = this.handleDrop.bind(this);
    this.handleDrag = this.handleDrag.bind(this);
    this.originalPosition = null;
  }

  getClients() {
    return [
      ['1','Stark, White and Abbott','Cloned Optimal Architecture'],
      ['2','Wiza LLC','Exclusive Bandwidth-Monitored Implementation'],
      ['3','Nolan LLC','Vision-Oriented 4Thgeneration Graphicaluserinterface'],
      ['4','Thompson PLC','Streamlined Regional Knowledgeuser'],
      ['5','Walker-Williamson','Team-Oriented 6Thgeneration Matrix'],
      ['6','Boehm and Sons','Automated Systematic Paradigm'],
      ['7','Runolfsson, Hegmann and Block','Integrated Transitional Strategy'],
      ['8','Schumm-Labadie','Operative Heuristic Challenge'],
      ['9','Kohler Group','Re-Contextualized Multi-Tasking Attitude'],
      ['10','Romaguera Inc','Managed Foreground Toolset'],
      ['11','Reilly-King','Future-Proofed Interactive Toolset'],
      ['12','Emard, Champlin and Runolfsdottir','Devolved Needs-Based Capability'],
      ['13','Fritsch, Cronin and Wolff','Open-Source 3Rdgeneration Website'],
      ['14','Borer LLC','Profit-Focused Incremental Orchestration'],
      ['15','Emmerich-Ankunding','User-Centric Stable Extranet'],
      ['16','Willms-Abbott','Progressive Bandwidth-Monitored Access'],
      ['17','Brekke PLC','Intuitive User-Facing Customerloyalty'],
      ['18','Bins, Toy and Klocko','Integrated Assymetric Software'],
      ['19','Hodkiewicz-Hayes','Programmable Systematic Securedline'],
      ['20','Murphy, Lang and Ferry','Organized Explicit Access'],
    ].map(companyDetails => ({
      id: companyDetails[0],
      name: companyDetails[1],
      description: companyDetails[2],
      status: 'backlog',
    }));
  }

  componentDidMount() {
  this.drake = Dragula([
    this.swimlanes.backlog.current,
    this.swimlanes.inProgress.current,
    this.swimlanes.complete.current,
  ]);

  this.drake.on('drag', this.handleDrag);
  this.drake.on('drop', this.handleDrop);
}

  componentWillUnmount() {
    if (this.drake) {
      this.drake.destroy();
    }
  }
  handleDrag(element, source) {
  this.originalPosition = {
    source: source,
    nextSibling: element.nextSibling,
  };
}
  handleDrop(element, target) {
  if (!target || !this.originalPosition) return;

  const allClients = [
    ...this.state.clients.backlog,
    ...this.state.clients.inProgress,
    ...this.state.clients.complete,
  ];

  const clientsById = {};

  allClients.forEach(client => {
    clientsById[client.id] = client;
  });

  const getLaneClients = (container, status) => {
    return Array.from(container.children)
      .map(card => {
        const client = clientsById[card.getAttribute('data-id')];

        if (!client) return null;

        return {
          ...client,
          status: status,
        };
      })
      .filter(Boolean);
  };

  // Read the new card positions before restoring the DOM.
  const updatedClients = {
    backlog: getLaneClients(
      this.swimlanes.backlog.current,
      'backlog'
    ),
    inProgress: getLaneClients(
      this.swimlanes.inProgress.current,
      'in-progress'
    ),
    complete: getLaneClients(
      this.swimlanes.complete.current,
      'complete'
    ),
  };

  // Restore the original DOM position.
  // React will now handle the actual update.
  const { source, nextSibling } = this.originalPosition;

  if (nextSibling && nextSibling.parentNode === source) {
    source.insertBefore(element, nextSibling);
  } else {
    source.appendChild(element);
  }

  this.originalPosition = null;

  // Update React state.
  this.setState({
    clients: updatedClients,
  });
}

  renderSwimlane(name, clients, ref) {
    return (
      <Swimlane
        name={name}
        clients={clients}
        dragulaRef={ref}
      />
    );
  }

  render() {
    return (
      <div className="Board">
        <div className="container-fluid">
          <div className="row">

            <div className="col-md-4">
              {this.renderSwimlane(
                'Backlog',
                this.state.clients.backlog,
                this.swimlanes.backlog
              )}
            </div>

            <div className="col-md-4">
              {this.renderSwimlane(
                'In Progress',
                this.state.clients.inProgress,
                this.swimlanes.inProgress
              )}
            </div>

            <div className="col-md-4">
              {this.renderSwimlane(
                'Complete',
                this.state.clients.complete,
                this.swimlanes.complete
              )}
            </div>

          </div>
        </div>
      </div>
    );
  }
}
