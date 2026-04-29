-- Add new fields to users table for tuteur specific data
ALTER TABLE users 
ADD COLUMN skills TEXT DEFAULT NULL,
ADD COLUMN availability BOOLEAN DEFAULT TRUE;

-- Create projects table
CREATE TABLE projects (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  status ENUM('proposé', 'validé', 'en cours', 'soutenu') DEFAULT 'proposé',
  tuteurId INT DEFAULT NULL,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (tuteurId) REFERENCES users(id) ON DELETE SET NULL
);
