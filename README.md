<h1>Architecture</h1>
<img  height="325" alt="image" src="https://github.com/user-attachments/assets/5e28812b-f18f-44d9-99e1-5c8cc74ca51f" />


This is a food store system that I have implemented using a microservice architecture. I chose microservices because they allow for easy scalability and flexibility.

The system is divided into four independent services: Cart, Auth, Order, and Food.

Each service is deployed separately, making it easy to scale individually as needed.

I have integrated an AutoScaler for the pods, which automatically adjusts the number of running instances based on traffic load and CPU usage.

<h1>Request</h1>

To deploy this system, please refer to the PDF file provided. Since this is a microservice-based application running on Amazon EKS, you will need to prepare a suitable environment:

Set up an EKS cluster to host the microservices.

Use Helm to install and configure the following components:

AWS Load Balancer Controller (ALB)

External DNS

Cluster Autoscaler (CA) for dynamic scaling of worker nodes.

<h1>CICD</h1>
To automate the deployment of both the Kubernetes manifests and the AWS infrastructure, please refer to the following links:

Kubernetes Manifests: https://github.com/codeweb2005/Food-Store-Manifest

AWS Infrastructure: https://github.com/codeweb2005/Food-Store-AWS
