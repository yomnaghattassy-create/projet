const Project = require('../models/Project');
const User = require('../models/User'); // Assuming User model path

// Assign a tuteur to a project
const assignTuteurToProject = async (req, res) => {
  try {
    const { projectId, tuteurId } = req.body;

    // Find the project
    const project = await Project.findByPk(projectId);
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    // Find the tuteur user
    const tuteur = await User.findByPk(tuteurId);
    if (!tuteur) {
      return res.status(404).json({ message: 'Tuteur not found' });
    }

    // Check if the user is actually a tuteur
    if (tuteur.role !== 'tuteur') {
      return res.status(400).json({ message: 'Selected user is not a tuteur' });
    }

    // Assign tuteur to project and save
    project.tuteurId = tuteurId;
    await project.save();

    return res.status(200).json({ 
      message: 'Tuteur successfully assigned to the project', 
      project 
    });

  } catch (error) {
    return res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  assignTuteurToProject
};
